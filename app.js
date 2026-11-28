
/* =========================================================================
   LMS Drone Mavic 4 Pro
   Penyimpanan: kapabilitas db artefak bila tersedia, jika tidak localStorage.
   ========================================================================= */
const M = window.MODUL || [];
const BAGIAN = {A:'Pengenalan & keselamatan',B:'Persiapan & pengoperasian',C:'Operasional & pemanfaatan',
                D:'Risiko & troubleshooting',E:'Aplikasi & sistem',F:'Legalitas, latihan & evaluasi'};
const FILM = 'https://claude.ai/artifact/7nsBCgE8SJE5AQJaNvd5qi'; // ganti dengan alamat Vercel film setelah terbit
const AMBANG = 80;           /* ambang lulus usulan modul, persen */
const MAKS = 6;              /* 3 pilihan ganda + 1 isian + 2 untuk skenario */

/* ------------------------------ penyimpanan -----------------------------
   Lapisan data berbicara langsung ke REST Supabase (PostgREST) memakai
   fetch bawaan peramban. Tidak ada pustaka yang perlu dipasang.

   Bila config.js belum diisi, atau Supabase tidak dapat dihubungi, aplikasi
   tetap berjalan penuh dengan penyimpanan di peramban perangkat ini saja.
   Keadaan itu ditandai "Data lokal" di pojok kanan atas.
------------------------------------------------------------------------- */
const LS = {
  get(k,d){ try{const v=localStorage.getItem('lmsdrone_'+k);return v?JSON.parse(v):d}catch(e){return d} },
  set(k,v){ try{localStorage.setItem('lmsdrone_'+k,JSON.stringify(v))}catch(e){} },
  del(k){ try{localStorage.removeItem('lmsdrone_'+k)}catch(e){} }
};

/* Satu koleksi dipetakan ke satu tabel; kunci primernya dipakai saat upsert. */
const TABEL = {
  peserta:{tabel:'peserta', pk:'id'},
  kelas:{tabel:'kelas', pk:'kode'},
  progres:{tabel:'progres', pk:'pid,bab'},
  nilai:{tabel:'nilai', pk:'pid,bab'},
  riwayat:{tabel:'riwayat', pk:'id'}
};

const Store = {
  url:'', key:'', token:null, mode:'lokal', siap:false, galat:null,

  async init(){
    const c = window.LMS_CONFIG || {};
    this.url = (c.SUPABASE_URL||'').replace(/\/+$/,'');
    this.key = c.SUPABASE_ANON_KEY||'';
    this.token = LS.get('token',null);
    if(!this.url || !this.key || /GANTI/i.test(this.url+this.key)){ this.mode='lokal'; this.siap=true; return }
    try{
      const r = await fetch(this.url+'/rest/v1/kelas?select=kode&limit=1',{headers:this._h()});
      this.mode = r.ok ? 'supabase' : 'lokal';
      if(!r.ok) this.galat = 'Supabase menolak permintaan ('+r.status+').';
    }catch(e){ this.mode='lokal'; this.galat='Supabase tidak dapat dihubungi.' }
    this.siap = true;
  },
  _h(extra){
    /* Kunci anon lama berbentuk JWT dan dipakai sekaligus sebagai Bearer.
       Kunci publishable baru (sb_publishable_...) bukan JWT, jadi Bearer
       hanya dikirim bila ada token pengguna yang sedang masuk. */
    const h = {'apikey':this.key,'Content-Type':'application/json'};
    if(this.token) h['Authorization'] = 'Bearer '+this.token;
    else if(/^ey/.test(this.key)) h['Authorization'] = 'Bearer '+this.key;
    return Object.assign(h, extra||{});
  },

  /* ---------------------------- autentikasi ---------------------------- */
  async masukAkun(email,sandi){
    if(this.mode!=='supabase') throw new Error('Supabase belum dikonfigurasi, sehingga masuk dengan akun belum dapat dilakukan.');
    const r = await fetch(this.url+'/auth/v1/token?grant_type=password',{
      method:'POST', headers:{'apikey':this.key,'Content-Type':'application/json'},
      body: JSON.stringify({email:email,password:sandi})});
    const d = await r.json().catch(()=>({}));
    if(!r.ok) throw new Error(d.error_description||d.msg||'Email atau kata sandi tidak cocok.');
    this.token = d.access_token; LS.set('token',this.token);
    const uid = d.user && d.user.id;
    const p = await fetch(this.url+'/rest/v1/profil?select=peran,nama,email&id=eq.'+uid,{headers:this._h()});
    const rows = p.ok ? await p.json() : [];
    if(!rows.length){ this.keluarAkun(); throw new Error('Akun ini belum diberi peran. Minta administrator menambahkannya ke tabel profil.') }
    return {uid:uid, email:email, peran:rows[0].peran, nama:rows[0].nama||email};
  },
  keluarAkun(){ this.token=null; LS.del('token') },

  /* ------------------------------ data ---------------------------------- */
  _lok(c){ return LS.get('col_'+c,{}) },
  _simpanLok(c,o){ LS.set('col_'+c,o) },

  async set(col,id,data){
    if(this.mode==='supabase' && TABEL[col]){
      const t = TABEL[col];
      try{
        if(col==='riwayat'){
          const r = await fetch(this.url+'/rest/v1/riwayat',{method:'POST',
            headers:this._h({'Prefer':'return=minimal'}), body:JSON.stringify(baris(col,data))});
          if(r.ok) return true;
        } else {
          const r = await fetch(this.url+'/rest/v1/'+t.tabel+'?on_conflict='+encodeURIComponent(t.pk),{
            method:'POST', headers:this._h({'Prefer':'resolution=merge-duplicates,return=minimal'}),
            body: JSON.stringify(baris(col,data,id))});
          if(r.ok) return true;
          this.galat = 'Penyimpanan ke Supabase ditolak ('+r.status+'). Data disimpan di perangkat ini.';
        }
      }catch(e){ this.galat='Supabase tidak dapat dihubungi. Data disimpan di perangkat ini.' }
    }
    const o=this._lok(col); o[id]=data; this._simpanLok(col,o); return false;
  },

  async get(col,id){
    if(this.mode==='supabase' && TABEL[col]){
      try{
        const q = kueriId(col,id);
        if(q){
          const r = await fetch(this.url+'/rest/v1/'+TABEL[col].tabel+'?select=*&'+q+'&limit=1',{headers:this._h()});
          if(r.ok){ const rows=await r.json(); return rows.length?dariBaris(col,rows[0]):null }
        }
      }catch(e){}
    }
    return this._lok(col)[id]||null;
  },

  async list(col){
    if(this.mode==='supabase' && TABEL[col]){
      try{
        const r = await fetch(this.url+'/rest/v1/'+TABEL[col].tabel+'?select=*&limit=5000',{headers:this._h()});
        if(r.ok){
          const rows = await r.json(), hasil={};
          rows.forEach(function(b){ hasil[kunci(col,b)] = dariBaris(col,b) });
          return hasil;
        }
      }catch(e){}
    }
    return this._lok(col);
  },

  async hapus(col,id){
    if(this.mode==='supabase' && TABEL[col]){
      try{
        const q = kueriId(col,id);
        if(q) await fetch(this.url+'/rest/v1/'+TABEL[col].tabel+'?'+q,{method:'DELETE',headers:this._h()});
      }catch(e){}
    }
    const o=this._lok(col); delete o[id]; this._simpanLok(col,o);
  },

  /* Menandai satu riwayat sudah ditinjau instruktur. */
  async tandaiTinjau(idBaris, catatan){
    if(this.mode!=='supabase') return false;
    try{
      const r = await fetch(this.url+'/rest/v1/riwayat?id=eq.'+idBaris,{method:'PATCH',
        headers:this._h({'Prefer':'return=minimal'}),
        body:JSON.stringify({ditinjau:true, catatan_instruktur:catatan||null})});
      return r.ok;
    }catch(e){ return false }
  }
};

/* Penerjemah antara bentuk di aplikasi dan bentuk baris tabel. */
function baris(col,d,id){
  if(col==='peserta') return {id:id, nama:d.nama, kode:d.kode, aktif:new Date(d.aktif||Date.now()).toISOString()};
  if(col==='kelas')   return {kode:d.kode, nama_satuan:d.nama_satuan||null};
  if(col==='progres') return {pid:d.pid, bab:d.bab, waktu:new Date(d.waktu||Date.now()).toISOString()};
  if(col==='nilai')   return {pid:d.pid, bab:d.bab, skor:d.skor, maks:d.maks, persen:d.persen,
                              lulus:d.lulus, waktu:new Date(d.waktu||Date.now()).toISOString()};
  if(col==='riwayat') return {pid:d.pid, bab:d.bab, skor:d.skor, maks:d.maks, persen:d.persen, lulus:d.lulus,
                              jawab_isian:d.jawabIsian||null, jawab_skenario:d.jawabSkenario||null,
                              waktu:new Date(d.waktu||Date.now()).toISOString()};
  return d;
}
function dariBaris(col,b){
  const t = x => x ? new Date(x).getTime() : Date.now();
  if(col==='peserta') return {nama:b.nama, kode:b.kode, dibuat:t(b.dibuat), aktif:t(b.aktif)};
  if(col==='kelas')   return {kode:b.kode, nama_satuan:b.nama_satuan, dibuat:t(b.dibuat)};
  if(col==='progres') return {pid:b.pid, bab:b.bab, waktu:t(b.waktu)};
  if(col==='nilai')   return {pid:b.pid, bab:b.bab, skor:b.skor, maks:b.maks, persen:b.persen, lulus:b.lulus, waktu:t(b.waktu)};
  if(col==='riwayat') return {baris:b.id, pid:b.pid, bab:b.bab, skor:b.skor, maks:b.maks, persen:b.persen,
                              lulus:b.lulus, jawabIsian:b.jawab_isian, jawabSkenario:b.jawab_skenario,
                              ditinjau:b.ditinjau, catatan:b.catatan_instruktur, waktu:t(b.waktu)};
  return b;
}
function kunci(col,b){
  if(col==='peserta') return b.id;
  if(col==='kelas')   return String(b.kode).toLowerCase();
  if(col==='riwayat') return b.pid+'__'+b.bab+'__'+b.id;
  return b.pid+'__'+b.bab;
}
function kueriId(col,id){
  if(col==='peserta') return 'id=eq.'+encodeURIComponent(id);
  if(col==='kelas')   return 'kode=eq.'+encodeURIComponent(String(id).toUpperCase());
  if(col==='riwayat') return null;
  const b = String(id).split('__');
  if(b.length<2) return null;
  return 'pid=eq.'+encodeURIComponent(b[0])+'&bab=eq.'+encodeURIComponent(b[b.length-1]);
}

/* --------------------------------- bantu -------------------------------- */
const el=(t,a,...k)=>{const n=document.createElement(t);
  if(a)for(const x in a){ if(x==='class')n.className=a[x]; else if(x==='html')n.innerHTML=a[x];
    else if(x.slice(0,2)==='on')n.addEventListener(x.slice(2),a[x]); else if(a[x]!=null&&a[x]!==false)n.setAttribute(x,a[x]) }
  k.flat().forEach(c=>{ if(c==null||c===false)return; n.appendChild(typeof c==='object'?c:document.createTextNode(String(c))) });
  return n};
const T=s=>document.createTextNode(s);
const slug=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
const tglID=ts=>{ if(!ts)return '—'; const d=new Date(ts);
  return d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})+' '+d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}) };
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* --------------------------------- gambar ------------------------------- */
const NS='http://www.w3.org/2000/svg';
function sv(t,a){const n=document.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);return n}
function stx(p,x,y,s,o){o=o||{};const n=sv('text',{x,y,'font-size':o.size||13,fill:o.fill||'currentColor',
  'text-anchor':o.anchor||'start','font-weight':o.weight||400,'font-family':o.mono?'JetBrains Mono, monospace':'Inter, sans-serif'});
  n.textContent=s;p.appendChild(n);return n}
function gambar(v){
  const W=760,H=240,s=sv('svg',{viewBox:'0 0 '+W+' '+H,role:'img'});
  s.setAttribute('aria-label','Diagram '+v.tipe);
  const B='#2f6fd0',G='#2e8b57',R='#c0392b',Y='#c8860d',D='currentColor';
  const L=v.label||[];
  const box=(x,y,w,h,c,fill)=>s.appendChild(sv('rect',{x,y,width:w,height:h,rx:10,fill:fill||'none',stroke:c,'stroke-width':1.6,opacity:fill?.12:1}));
  if(v.tipe==='pesawat'){
    const cx=180,cy=120,g=sv('g',{});s.appendChild(g);
    [[-62,-48],[62,-48],[66,44],[-66,44]].forEach(a=>{
      g.appendChild(sv('line',{x1:cx+a[0]*.42,y1:cy+a[1]*.42,x2:cx+a[0],y2:cy+a[1],stroke:D,'stroke-width':2,'stroke-linecap':'round',opacity:.75}));
      g.appendChild(sv('ellipse',{cx:cx+a[0],cy:cy+a[1],rx:32,ry:9,fill:'none',stroke:D,'stroke-width':1.6,opacity:.5}));
    });
    g.appendChild(sv('rect',{x:cx-27,y:cy-22,width:54,height:46,rx:11,fill:'none',stroke:D,'stroke-width':2}));
    g.appendChild(sv('rect',{x:cx-12,y:cy-32,width:24,height:11,rx:4,fill:'none',stroke:B,'stroke-width':2}));
    g.appendChild(sv('circle',{cx:cx,cy:cy+30,r:12,fill:'none',stroke:B,'stroke-width':2}));
    L.forEach((t,i)=>{const y=44+i*36;
      s.appendChild(sv('circle',{cx:336,cy:y-4,r:4,fill:B}));
      s.appendChild(sv('line',{x1:300,y1:y-4,x2:332,y2:y-4,stroke:B,'stroke-width':1.4,opacity:.7}));
      stx(s,350,y,t,{size:14,fill:D});});
  } else if(v.tipe==='remote'){
    const cx=170,cy=130,g=sv('g',{});s.appendChild(g);
    g.appendChild(sv('rect',{x:cx-78,y:cy-44,width:156,height:92,rx:14,fill:'none',stroke:D,'stroke-width':2}));
    g.appendChild(sv('rect',{x:cx-50,y:cy-28,width:100,height:54,rx:6,fill:'none',stroke:D,'stroke-width':1.4,opacity:.55}));
    g.appendChild(sv('circle',{cx:cx-60,cy:cy+30,r:12,fill:'none',stroke:B,'stroke-width':2}));
    g.appendChild(sv('circle',{cx:cx+60,cy:cy+30,r:12,fill:'none',stroke:B,'stroke-width':2}));
    g.appendChild(sv('line',{x1:cx-48,y1:cy-44,x2:cx-62,y2:cy-84,stroke:D,'stroke-width':2,'stroke-linecap':'round'}));
    g.appendChild(sv('line',{x1:cx+48,y1:cy-44,x2:cx+62,y2:cy-84,stroke:D,'stroke-width':2,'stroke-linecap':'round'}));
    L.forEach((t,i)=>{const y=48+i*32;
      s.appendChild(sv('rect',{x:300,y:y-15,width:9,height:9,rx:2,fill:i===0?G:i===1?R:B}));
      stx(s,322,y-6,t,{size:14,fill:D});});
  } else if(v.tipe==='daftar'){
    L.forEach((t,i)=>{const y=34+i*34;
      s.appendChild(sv('rect',{x:26,y:y-16,width:22,height:22,rx:5,fill:'none',stroke:G,'stroke-width':1.8}));
      s.appendChild(sv('path',{d:'M 31 '+(y-6)+' l 5 6 l 8 -12',fill:'none',stroke:G,'stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round'}));
      stx(s,62,y,t,{size:15,fill:D});});
  } else if(v.tipe==='alur'){
    const n=L.length,w=Math.min(150,(W-60-(n-1)*22)/n);
    L.forEach((t,i)=>{const x=30+i*(w+22);
      box(x,86,w,68,i===0?B:i===n-1?G:D,i===0||i===n-1?'y':null);
      const kata=t.split(' ');let baris=[],cur='';
      kata.forEach(k=>{ if((cur+' '+k).trim().length<=16)cur=(cur+' '+k).trim(); else {baris.push(cur);cur=k} });
      baris.push(cur);
      baris.slice(0,3).forEach((b,j)=>stx(s,x+w/2,114+j*16-(baris.length-1)*8,b,{size:12.5,anchor:'middle',fill:D}));
      if(i<n-1){ s.appendChild(sv('path',{d:'M '+(x+w+4)+' 120 L '+(x+w+16)+' 120',stroke:D,'stroke-width':1.6,opacity:.6}));
        s.appendChild(sv('path',{d:'M '+(x+w+11)+' 115 L '+(x+w+17)+' 120 L '+(x+w+11)+' 125',fill:'none',stroke:D,'stroke-width':1.6,opacity:.6})); }
    });
  } else if(v.tipe==='ruang'){
    s.appendChild(sv('line',{x1:30,y1:196,x2:730,y2:196,stroke:D,'stroke-width':2}));
    s.appendChild(sv('line',{x1:30,y1:86,x2:560,y2:86,stroke:B,'stroke-width':2,'stroke-dasharray':'10 7'}));
    [[120,40],[250,56],[420,30]].forEach(o=>{
      s.appendChild(sv('rect',{x:o[0],y:196-o[1],width:30,height:o[1],rx:3,fill:'none',stroke:D,'stroke-width':1.4,opacity:.55}))});
    s.appendChild(sv('circle',{cx:330,cy:132,r:9,fill:'none',stroke:B,'stroke-width':2}));
    s.appendChild(sv('line',{x1:316,y1:132,x2:344,y2:132,stroke:B,'stroke-width':1.6}));
    L.forEach((t,i)=>{const y=40+i*32;
      s.appendChild(sv('rect',{x:580,y:y-14,width:9,height:9,rx:2,fill:i===0?B:i===1?R:G}));
      stx(s,600,y-5,t,{size:13.5,fill:D});});
  } else if(v.tipe==='bingkai'){
    s.appendChild(sv('rect',{x:40,y:40,width:260,height:160,rx:8,fill:'none',stroke:D,'stroke-width':2}));
    [[40,40],[300,40],[40,200],[300,200]].forEach(c=>s.appendChild(sv('rect',{x:c[0]-6,y:c[1]-6,width:12,height:12,fill:Y})));
    s.appendChild(sv('line',{x1:126,y1:40,x2:126,y2:200,stroke:D,'stroke-width':1,opacity:.3}));
    s.appendChild(sv('line',{x1:213,y1:40,x2:213,y2:200,stroke:D,'stroke-width':1,opacity:.3}));
    s.appendChild(sv('line',{x1:40,y1:93,x2:300,y2:93,stroke:D,'stroke-width':1,opacity:.3}));
    s.appendChild(sv('line',{x1:40,y1:146,x2:300,y2:146,stroke:D,'stroke-width':1,opacity:.3}));
    L.forEach((t,i)=>{const y=60+i*36;
      s.appendChild(sv('rect',{x:350,y:y-16,width:22,height:22,rx:5,fill:'none',stroke:B,'stroke-width':1.6}));
      stx(s,361,y,String(i+1),{size:12,anchor:'middle',fill:B,mono:1,weight:600});
      stx(s,386,y,t,{size:14.5,fill:D});});
  } else { /* tangga */
    const n=L.length;
    L.forEach((t,i)=>{const w=150,x=40+i*150,y=190-i*38;
      s.appendChild(sv('rect',{x:x,y:y,width:140,height:34,rx:7,fill:B,opacity:.12+i*.06}));
      s.appendChild(sv('rect',{x:x,y:y,width:140,height:34,rx:7,fill:'none',stroke:B,'stroke-width':1.4}));
      stx(s,x+16,y+22,String(i+1),{size:13,fill:B,mono:1,weight:600});
      stx(s,x+34,y+22,t.length>16?t.slice(0,15)+'…':t,{size:12.5,fill:D});
      if(i<n-1)s.appendChild(sv('line',{x1:x+140,y1:y,x2:x+150,y2:y-4,stroke:B,'stroke-width':1.2,opacity:.5}));
    });
  }
  return s;
}

/* ------------------------------ status umum ----------------------------- */
let S = { peran:null, peserta:null, akun:null, view:'masuk', bab:null, kuis:null, lihat:null, tab:'ikhtisar' };

function simpanSesi(){ LS.set('sesi',{peran:S.peran,peserta:S.peserta,akun:S.akun}) }
function muatSesi(){ const s=LS.get('sesi',null); if(s&&s.peran){S.peran=s.peran;S.peserta=s.peserta;S.akun=s.akun||null;return true} return false }

/* ------------------------------ penilaian ------------------------------- */
function nilaiIsian(jawab,kunci){
  const a=norm(jawab); if(!a)return false;
  return (kunci||[]).some(k=>{const n=norm(k);return a===n||a.indexOf(n)>=0||(n.length>4&&n.indexOf(a)>=0)});
}
function nilaiSkenario(jawab,kunci){
  const a=norm(jawab); if(a.split(' ').length<4)return {poin:0,cocok:[]};
  const cocok=(kunci||[]).filter(k=>a.indexOf(norm(k))>=0);
  const r=cocok.length/Math.max(1,(kunci||[]).length);
  return {poin: r>=.6?2 : r>=.3?1 : 0, cocok:cocok};
}
function hitung(mod,jwb){
  let skor=0; const rinci=[];
  mod.kuis.pg.forEach((q,i)=>{const benar=jwb.pg[i]===q.benar; if(benar)skor++;
    rinci.push({jenis:'Pilihan ganda',soal:q.t,benar:benar,poin:benar?1:0,maks:1,jawab:jwb.pg[i]!=null?q.opsi[jwb.pg[i]]:'(kosong)',kunci:q.opsi[q.benar],alasan:q.alasan})});
  const qi=mod.kuis.isian[0],bi=nilaiIsian(jwb.isian,qi.jawab); if(bi)skor++;
  rinci.push({jenis:'Isian singkat',soal:qi.t,benar:bi,poin:bi?1:0,maks:1,jawab:jwb.isian||'(kosong)',kunci:qi.jawab[0],alasan:qi.alasan});
  const qs=mod.kuis.skenario[0],hs=nilaiSkenario(jwb.skenario,qs.kunci); skor+=hs.poin;
  rinci.push({jenis:'Analisis skenario',soal:qs.t,benar:hs.poin===2,poin:hs.poin,maks:2,jawab:jwb.skenario||'(kosong)',
    kunci:qs.model,alasan:'Dinilai otomatis dari cakupan kata kunci: '+hs.cocok.length+' dari '+qs.kunci.length+' kata kunci ditemukan. Instruktur dapat meninjau ulang jawaban ini.'});
  const persen=Math.round(skor/MAKS*100);
  return {skor:skor,maks:MAKS,persen:persen,lulus:persen>=AMBANG,rinci:rinci};
}

/* ------------------------------- perutean ------------------------------- */
function pergi(v,opt){ S.view=v; Object.assign(S,opt||{}); window.scrollTo(0,0); render() }

/* ===================== tampilan: masuk ================================== */
function vMasuk(){
  const app=document.getElementById('app'); app.innerHTML='';
  let peran='peserta';
  const wrap=el('div',{style:'max-width:460px;margin:20px auto'});
  const kartu=el('div',{class:'card'});
  wrap.appendChild(el('img',{class:'loginLogo',src:'logo.png',alt:'Logo Gugus Keamanan Laut'}));
  wrap.appendChild(el('div',{class:'loginUnit'},'Guskamla Koarmada I'));
  wrap.appendChild(el('h2',{class:'page',style:'text-align:center'},'Masuk'));
  wrap.appendChild(el('p',{class:'sub',style:'text-align:center'},'Pelatihan mandiri pengoperasian drone DJI Mavic 4 Pro · 19 modul'));
  const tabs=el('div',{class:'tabs'});
  const isi=el('div');
  [['peserta','Peserta'],['akun','Instruktur / Admin']].forEach(([k,n])=>{
    const b=el('button',{class:k==='peserta'?'on':'',onclick:()=>{peran=k;
      [...tabs.children].forEach(c=>c.classList.remove('on')); b.classList.add('on'); isiForm()}},n);
    tabs.appendChild(b);
  });
  kartu.appendChild(tabs); kartu.appendChild(isi);

  function isiForm(){
    isi.innerHTML='';
    if(peran==='peserta'){
      const nama=el('input',{type:'text',placeholder:'Nama lengkap dan pangkat',autocomplete:'name'});
      const kode=el('input',{type:'text',placeholder:'Contoh: GKL-I',style:'text-transform:uppercase'});
      isi.appendChild(el('div',{class:'field'},el('label',{},'Nama peserta'),nama));
      isi.appendChild(el('div',{class:'field'},el('label',{},'Kode satuan dari instruktur'),kode,
        el('div',{class:'hint'},'Kode ini diberikan instruktur. Peserta dengan kode yang sama berada dalam satu kelas.')));
      const pesan=el('div',{class:'hint',style:'color:var(--red);min-height:18px'});
      const btn=el('button',{class:'pri',style:'width:100%',onclick:async()=>{
        const n=nama.value.trim(), k=kode.value.trim().toUpperCase();
        if(n.length<3){pesan.textContent='Isi nama lengkap.';return}
        if(k.length<2){pesan.textContent='Isi kode satuan dari instruktur.';return}
        btn.disabled=true; btn.textContent='Memeriksa…';
        if(Store.mode==='supabase'){
          const adaKelas=await Store.get('kelas',k);
          if(!adaKelas){
            pesan.textContent='Kode satuan '+k+' belum terdaftar. Minta instruktur menambahkannya.';
            btn.disabled=false; btn.textContent='Masuk sebagai peserta'; return;
          }
        } else {
          await Store.set('kelas',k.toLowerCase(),{kode:k});
        }
        const id=k.toLowerCase()+'__'+slug(n);
        const ada=await Store.get('peserta',id);
        const data=ada?Object.assign({},ada,{aktif:Date.now()}):{nama:n,kode:k,dibuat:Date.now(),aktif:Date.now()};
        await Store.set('peserta',id,data);
        S.peran='peserta'; S.peserta={id:id,nama:n,kode:k}; S.akun=null; simpanSesi(); pergi('beranda');
      }},'Masuk sebagai peserta');
      isi.appendChild(pesan); isi.appendChild(btn);
      if(Store.mode!=='supabase')
        isi.appendChild(el('div',{class:'notice n-yellow',style:'margin-top:16px;margin-bottom:0'},
          'Supabase belum terhubung, sehingga kemajuan tersimpan di peramban perangkat ini saja dan tidak muncul di dasbor instruktur.'));
    } else {
      const email=el('input',{type:'email',placeholder:'nama@satuan.mil.id',autocomplete:'username'});
      const sandi=el('input',{type:'password',placeholder:'Kata sandi',autocomplete:'current-password'});
      isi.appendChild(el('div',{class:'field'},el('label',{},'Email akun'),email));
      isi.appendChild(el('div',{class:'field'},el('label',{},'Kata sandi'),sandi));
      const pesan=el('div',{class:'hint',style:'color:var(--red);min-height:18px'});
      const btn=el('button',{class:'pri',style:'width:100%',onclick:async()=>{
        pesan.textContent=''; btn.disabled=true; btn.textContent='Memeriksa…';
        try{
          const a=await Store.masukAkun(email.value.trim(),sandi.value);
          S.peran=a.peran; S.akun=a; S.peserta=null; simpanSesi();
          pergi(a.peran==='admin'?'admin':'instruktur');
        }catch(e){
          pesan.textContent=e.message||'Gagal masuk.';
          btn.disabled=false; btn.textContent='Masuk';
        }
      }},'Masuk');
      isi.appendChild(pesan); isi.appendChild(btn);
      isi.appendChild(el('div',{class:'notice n-blue',style:'margin-top:16px;margin-bottom:0'},
        Store.mode==='supabase'
          ? 'Akun instruktur dan administrator dibuat administrator lewat Supabase, lalu diberi peran pada tabel profil.'
          : 'Masuk dengan akun memerlukan Supabase. Isi berkas config.js lebih dahulu dengan URL dan kunci anon proyek Anda.'));
    }
  }
  isiForm();
  wrap.appendChild(kartu);
  wrap.appendChild(el('div',{class:'hint',style:'text-align:center;margin-top:16px'},
    'Seluruh materi bersumber dari buku Modul Mandiri Pengoperasian Drone Mavic 4 Pro.'));
  app.appendChild(wrap);
}

/* ===================== tampilan: beranda peserta ======================== */
async function vBeranda(){
  const app=document.getElementById('app'); app.innerHTML='';
  app.appendChild(el('div',{class:'empty'},'Memuat kemajuan…'));
  const pid=S.peserta.id;
  const prog=await Store.list('progres'), nilai=await Store.list('nilai');
  const mine={}, nmine={};
  Object.keys(prog).forEach(k=>{ if(prog[k].pid===pid)mine[prog[k].bab]=prog[k] });
  Object.keys(nilai).forEach(k=>{ if(nilai[k].pid===pid)nmine[nilai[k].bab]=nilai[k] });
  const selesai=M.filter(m=>nmine[m.bab]&&nmine[m.bab].lulus).length;
  const dibaca=M.filter(m=>mine[m.bab]).length;
  const nilaiArr=M.map(m=>nmine[m.bab]).filter(Boolean);
  const rata=nilaiArr.length?Math.round(nilaiArr.reduce((a,b)=>a+b.persen,0)/nilaiArr.length):0;

  app.innerHTML='';
  app.appendChild(el('h2',{class:'page'},'Selamat datang, '+S.peserta.nama));
  app.appendChild(el('p',{class:'sub'},'Satuan '+S.peserta.kode+' · '+M.length+' modul sesuai 19 bab buku'));

  const r=56, c=2*Math.PI*(r-6), pct=selesai/M.length;
  const ring=sv('svg',{width:'130',height:'130',viewBox:'0 0 130 130'});
  ring.appendChild(sv('circle',{cx:65,cy:65,r:r-6,fill:'none',stroke:'var(--line)','stroke-width':11}));
  ring.appendChild(sv('circle',{cx:65,cy:65,r:r-6,fill:'none',stroke:'var(--blue)','stroke-width':11,'stroke-linecap':'round',
    'stroke-dasharray':c,'stroke-dashoffset':c*(1-pct),transform:'rotate(-90 65 65)'}));
  stx(ring,65,68,selesai+'/'+M.length,{size:24,anchor:'middle',weight:700,fill:'var(--fg)'});
  stx(ring,65,86,'modul lulus',{size:11,anchor:'middle',fill:'var(--dim)'});

  const atas=el('div',{class:'card',style:'display:flex;gap:24px;align-items:center;flex-wrap:wrap'});
  atas.appendChild(el('div',{class:'ring'},ring));
  const stats=el('div',{class:'grid g3',style:'flex:1;min-width:240px'});
  [[dibaca,'Modul dibaca'],[nilaiArr.length,'Modul dievaluasi'],[rata+'%','Rata-rata nilai']].forEach(([n,l])=>{
    stats.appendChild(el('div',{class:'stat'},el('div',{class:'n'},String(n)),el('div',{class:'l'},l)));
  });
  atas.appendChild(stats);
  app.appendChild(atas);

  const lanjut=M.find(m=>!nmine[m.bab]||!nmine[m.bab].lulus);
  if(lanjut){
    app.appendChild(el('div',{class:'card',style:'margin-top:14px;display:flex;gap:16px;align-items:center;flex-wrap:wrap'},
      el('div',{style:'flex:1;min-width:200px'},
        el('div',{class:'tag t-blue'},'Lanjutkan'),
        el('div',{style:'font-weight:600;margin-top:7px'},'Modul '+lanjut.bab+' · '+lanjut.judul),
        el('div',{class:'hint'},lanjut.inti)),
      el('button',{class:'pri',onclick:()=>pergi('modul',{bab:lanjut.bab})},'Buka modul')));
  } else {
    app.appendChild(el('div',{class:'card',style:'margin-top:14px;background:var(--green-soft);border-color:transparent'},
      el('b',{},'Seluruh 19 modul sudah lulus.'),
      el('div',{class:'hint'},'Lanjutkan ke uji praktik bersama pelatih sesuai Bab 19.')));
  }

  const sec=el('div',{class:'sec'});
  sec.appendChild(el('h3',{},'Daftar modul'));
  const list=el('div',{class:'modList'});
  let bagianAktif='';
  M.forEach(m=>{
    if(m.bagian!==bagianAktif){ bagianAktif=m.bagian;
      list.appendChild(el('div',{style:'font-size:.78rem;color:var(--dim);font-weight:600;margin-top:8px;letter-spacing:.04em;text-transform:uppercase'},
        'Bagian '+m.bagian+' · '+BAGIAN[m.bagian])); }
    const n=nmine[m.bab], dib=mine[m.bab];
    const kls='modRow'+(n&&n.lulus?' done':dib?' open':'');
    const kanan=el('div',{class:'modEnd'});
    if(n) kanan.appendChild(el('span',{class:'tag '+(n.lulus?'t-green':'t-yellow')},n.persen+'%'));
    else if(dib) kanan.appendChild(el('span',{class:'tag t-blue'},'Dibaca'));
    else kanan.appendChild(el('span',{class:'tag t-dim'},'Belum'));
    list.appendChild(el('button',{class:kls,onclick:()=>pergi('modul',{bab:m.bab})},
      el('div',{class:'modNo'},String(m.bab)),
      el('div',{class:'modMid'},el('b',{},m.judul),el('span',{},m.inti)),
      kanan));
  });
  sec.appendChild(list);
  app.appendChild(sec);
  app.appendChild(el('div',{class:'row',style:'margin-top:22px'},
    el('button',{onclick:()=>pergi('riwayat')},'Riwayat evaluasi saya')));
}

/* ===================== tampilan: isi modul ============================== */
async function vModul(){
  const app=document.getElementById('app'); app.innerHTML='';
  const m=M.find(x=>x.bab===S.bab); if(!m){pergi('beranda');return}
  const pid=S.peserta.id;
  const sudah=await Store.get('progres',pid+'__'+m.bab);
  const n=await Store.get('nilai',pid+'__'+m.bab);

  app.appendChild(el('div',{class:'crumb'},
    el('button',{onclick:()=>pergi('beranda')},'← Daftar modul'),
    T('·'), T('Bagian '+m.bagian+' · '+BAGIAN[m.bagian])));
  app.appendChild(el('div',{class:'row sp',style:'align-items:flex-start;margin-bottom:6px'},
    el('h2',{class:'page',style:'flex:1;min-width:200px'},'Modul '+m.bab+'. '+m.judul),
    n?el('span',{class:'tag '+(n.lulus?'t-green':'t-yellow')},'Nilai '+n.persen+'%'):null));
  app.appendChild(el('p',{class:'lead'},m.inti));

  const kartu=el('div',{class:'card'});
  kartu.appendChild(el('h3',{style:'font-size:.84rem;text-transform:uppercase;letter-spacing:.07em;color:var(--dim);margin-bottom:10px'},'Tujuan pembelajaran'));
  kartu.appendChild(el('ol',{class:'tujuan'},m.tujuan.map(t=>el('li',{},t))));
  app.appendChild(kartu);

  const s1=el('div',{class:'sec'});
  s1.appendChild(el('h3',{},'Materi inti'));
  s1.appendChild(el('div',{class:'card'},el('ul',{class:'poin'},m.poin.map(p=>el('li',{},p)))));
  app.appendChild(s1);

  const s2=el('div',{class:'sec'});
  s2.appendChild(el('h3',{},'Gambar: ikhtisar modul'));
  const vz=el('div',{class:'visual'}); vz.appendChild(gambar(m.visual)); s2.appendChild(vz);
  app.appendChild(s2);

  if(m.tabel){
    const s3=el('div',{class:'sec'});
    s3.appendChild(el('h3',{},m.tabel.judul));
    const tw=el('div',{class:'tblWrap'}), tb=el('table');
    tb.appendChild(el('thead',{},el('tr',{},m.tabel.kolom.map(k=>el('th',{},k)))));
    tb.appendChild(el('tbody',{},m.tabel.baris.map(r=>el('tr',{},r.map(c=>el('td',{},c))))));
    tw.appendChild(tb); s3.appendChild(tw); app.appendChild(s3);
  }
  if(m.catatan) app.appendChild(el('div',{class:'catat'},m.catatan));

  const s4=el('div',{class:'sec'});
  s4.appendChild(el('h3',{},'Video pembelajaran'));
  s4.appendChild(el('div',{class:'card',style:'display:flex;gap:16px;align-items:center;flex-wrap:wrap'},
    el('div',{style:'flex:1;min-width:220px'},
      el('b',{},'Film ringkasan, bagian Bab '+m.bab),
      el('div',{class:'hint'},'Video animasi 4 menit 45 detik bersuara narasi; tautan membuka tepat pada bagian bab ini.')),
    el('a',{href:FILM+'#bab-'+String(m.bab).padStart(2,'0'),target:'_blank',rel:'noopener',
      style:'text-decoration:none'},el('button',{class:'pri'},'Putar bagian bab ini'))));
  app.appendChild(s4);

  const aksi=el('div',{class:'row',style:'margin-top:26px'});
  const btnBaca=el('button',{onclick:async()=>{
    btnBaca.disabled=true;
    await Store.set('progres',pid+'__'+m.bab,{pid:pid,bab:m.bab,nama:S.peserta.nama,kode:S.peserta.kode,waktu:Date.now()});
    btnBaca.textContent='Ditandai selesai dibaca';
  }},sudah?'Ditandai selesai dibaca':'Tandai selesai dibaca');
  if(sudah)btnBaca.disabled=true;
  aksi.appendChild(btnBaca);
  aksi.appendChild(el('button',{class:'pri',onclick:()=>pergi('kuis',{bab:m.bab,
    kuis:{i:0,jwb:{pg:[null,null,null],isian:'',skenario:''}}})}, n?'Ulangi evaluasi':'Mulai evaluasi'));
  const idx=M.findIndex(x=>x.bab===m.bab);
  if(idx<M.length-1)aksi.appendChild(el('button',{class:'gh',onclick:()=>pergi('modul',{bab:M[idx+1].bab})},'Modul berikutnya →'));
  app.appendChild(aksi);
}

/* ===================== tampilan: kuis =================================== */
function vKuis(){
  const app=document.getElementById('app'); app.innerHTML='';
  const m=M.find(x=>x.bab===S.bab), K=S.kuis;
  const urut=[].concat(
    m.kuis.pg.map((q,i)=>({jenis:'pg',q:q,i:i})),
    [{jenis:'isian',q:m.kuis.isian[0]}],
    [{jenis:'skenario',q:m.kuis.skenario[0]}]);
  const cur=urut[K.i], total=urut.length;

  app.appendChild(el('div',{class:'crumb'},
    el('button',{onclick:()=>pergi('modul',{bab:m.bab})},'← Kembali ke modul'),
    T('·'), T('Modul '+m.bab+' · '+m.judul)));
  app.appendChild(el('div',{class:'prog',style:'margin-bottom:18px'},el('i',{style:'width:'+((K.i)/total*100)+'%'})));

  const kartu=el('div',{class:'card'});
  kartu.appendChild(el('div',{class:'qmeta'},
    el('span',{class:'tag t-blue'},'Soal '+(K.i+1)+' dari '+total),
    el('span',{class:'tag t-dim'},cur.jenis==='pg'?'Pilihan ganda':cur.jenis==='isian'?'Isian singkat':'Analisis skenario'),
    cur.jenis==='skenario'?el('span',{class:'tag t-yellow'},'Bobot 2 poin'):el('span',{class:'tag t-dim'},'Bobot 1 poin')));
  kartu.appendChild(el('p',{style:'font-size:1.06rem;font-weight:500;margin:0 0 18px;line-height:1.55'},cur.q.t));

  let siap=false;
  if(cur.jenis==='pg'){
    cur.q.opsi.forEach((o,i)=>{
      const b=el('button',{class:'opt'+(K.jwb.pg[cur.i]===i?' sel':''),onclick:()=>{K.jwb.pg[cur.i]=i;render()}},o);
      kartu.appendChild(b);
    });
    siap=K.jwb.pg[cur.i]!=null;
  } else if(cur.jenis==='isian'){
    const inp=el('input',{type:'text',placeholder:'Tulis jawaban singkat',value:K.jwb.isian,
      oninput:e=>{K.jwb.isian=e.target.value; btn.disabled=!e.target.value.trim()}});
    kartu.appendChild(inp);
    kartu.appendChild(el('div',{class:'hint'},'Jawaban dinilai dari kata kuncinya, bukan dari susunan kalimat.'));
    siap=!!K.jwb.isian.trim();
  } else {
    const ta=el('textarea',{placeholder:'Tulis jawaban Anda. Sebutkan tindakan dan alasannya.',
      oninput:e=>{K.jwb.skenario=e.target.value; btn.disabled=e.target.value.trim().split(/\s+/).length<4}});
    ta.value=K.jwb.skenario;
    kartu.appendChild(ta);
    kartu.appendChild(el('div',{class:'hint'},'Dinilai otomatis dari cakupan kata kunci dan dapat ditinjau instruktur. Bobot 2 poin.'));
    siap=K.jwb.skenario.trim().split(/\s+/).length>=4;
  }

  const nav=el('div',{class:'row sp',style:'margin-top:20px'});
  nav.appendChild(K.i>0?el('button',{onclick:()=>{K.i--;render()}},'← Sebelumnya'):el('span'));
  var btn=el('button',{class:'pri',disabled:!siap,onclick:async()=>{
    if(K.i<total-1){ K.i++; render(); return }
    btn.disabled=true; btn.textContent='Menilai…';
    const h=hitung(m,K.jwb), pid=S.peserta.id, ts=Date.now();
    const ringkas={pid:pid,bab:m.bab,nama:S.peserta.nama,kode:S.peserta.kode,
      skor:h.skor,maks:h.maks,persen:h.persen,lulus:h.lulus,waktu:ts};
    await Store.set('nilai',pid+'__'+m.bab,ringkas);
    await Store.set('riwayat',pid+'__'+m.bab+'__'+ts,Object.assign({},ringkas,{
      jawabIsian:K.jwb.isian, jawabSkenario:K.jwb.skenario,
      rinci:h.rinci.map(r=>({jenis:r.jenis,poin:r.poin,maks:r.maks}))}));
    if(!await Store.get('progres',pid+'__'+m.bab))
      await Store.set('progres',pid+'__'+m.bab,{pid:pid,bab:m.bab,nama:S.peserta.nama,kode:S.peserta.kode,waktu:ts});
    pergi('hasil',{lihat:h});
  }}, K.i<total-1?'Berikutnya →':'Selesai dan nilai');
  nav.appendChild(btn);
  kartu.appendChild(nav);
  app.appendChild(kartu);
}

/* ===================== tampilan: hasil ================================== */
function vHasil(){
  const app=document.getElementById('app'); app.innerHTML='';
  const m=M.find(x=>x.bab===S.bab), h=S.lihat;
  app.appendChild(el('div',{class:'crumb'},el('button',{onclick:()=>pergi('beranda')},'← Daftar modul'),
    T('·'),T('Modul '+m.bab+' · '+m.judul)));
  const warna=h.lulus?'var(--green)':'var(--yellow)';
  app.appendChild(el('div',{class:'card',style:'display:flex;gap:24px;align-items:center;flex-wrap:wrap'},
    el('div',{},el('div',{class:'bigscore',style:'color:'+warna},h.persen+'%'),
      el('div',{class:'hint'},h.skor+' dari '+h.maks+' poin')),
    el('div',{style:'flex:1;min-width:220px'},
      el('div',{class:'tag '+(h.lulus?'t-green':'t-yellow'),style:'margin-bottom:8px'},h.lulus?'Lulus':'Belum lulus'),
      el('div',{},h.lulus?'Nilai memenuhi ambang usulan modul, yaitu '+AMBANG+' persen.'
        :'Ambang usulan modul adalah '+AMBANG+' persen. Baca ulang materi lalu ulangi evaluasi.'),
      el('div',{class:'hint'},'Standar kelulusan ini usulan modul dan perlu disahkan satuan.'))));

  const sec=el('div',{class:'sec'});
  sec.appendChild(el('h3',{},'Pembahasan'));
  h.rinci.forEach((r,i)=>{
    const k=el('div',{class:'card',style:'margin-bottom:12px'});
    k.appendChild(el('div',{class:'qmeta'},
      el('span',{class:'tag t-dim'},r.jenis),
      el('span',{class:'tag '+(r.poin===r.maks?'t-green':r.poin>0?'t-yellow':'t-red')},r.poin+' / '+r.maks+' poin')));
    k.appendChild(el('div',{style:'font-weight:500;margin-bottom:10px'},r.soal));
    k.appendChild(el('div',{style:'font-size:.9rem'},el('b',{style:'color:var(--dim);font-weight:600'},'Jawaban Anda: '),T(r.jawab)));
    if(r.jenis==='Analisis skenario'){
      k.appendChild(el('div',{class:'alasan'},el('b',{},'Jawaban acuan'),T(r.kunci)));
      k.appendChild(el('div',{class:'hint'},r.alasan));
    } else {
      if(!r.benar)k.appendChild(el('div',{style:'font-size:.9rem;margin-top:4px'},
        el('b',{style:'color:var(--dim);font-weight:600'},'Kunci: '),T(r.kunci)));
      k.appendChild(el('div',{class:'alasan'},el('b',{},'Penjelasan'),T(r.alasan)));
    }
    sec.appendChild(k);
  });
  app.appendChild(sec);
  const idx=M.findIndex(x=>x.bab===m.bab);
  app.appendChild(el('div',{class:'row',style:'margin-top:20px'},
    el('button',{onclick:()=>pergi('modul',{bab:m.bab})},'Baca ulang modul'),
    el('button',{onclick:()=>pergi('kuis',{bab:m.bab,kuis:{i:0,jwb:{pg:[null,null,null],isian:'',skenario:''}}})},'Ulangi evaluasi'),
    idx<M.length-1?el('button',{class:'pri',onclick:()=>pergi('modul',{bab:M[idx+1].bab})},'Modul berikutnya →'):null));
}

/* ===================== tampilan: riwayat peserta ======================== */
async function vRiwayat(){
  const app=document.getElementById('app'); app.innerHTML='';
  app.appendChild(el('div',{class:'empty'},'Memuat riwayat…'));
  const all=await Store.list('riwayat');
  const mine=Object.keys(all).map(k=>all[k]).filter(r=>r.pid===S.peserta.id).sort((a,b)=>b.waktu-a.waktu);
  app.innerHTML='';
  app.appendChild(el('div',{class:'crumb'},el('button',{onclick:()=>pergi('beranda')},'← Beranda')));
  app.appendChild(el('h2',{class:'page'},'Riwayat evaluasi'));
  app.appendChild(el('p',{class:'sub'},mine.length+' percobaan tercatat untuk '+S.peserta.nama));
  if(!mine.length){ app.appendChild(el('div',{class:'card empty'},'Belum ada evaluasi yang dikerjakan.')); return }
  const tw=el('div',{class:'tblWrap'}),tb=el('table');
  tb.appendChild(el('thead',{},el('tr',{},['Waktu','Modul','Skor','Nilai','Hasil'].map(h=>el('th',{},h)))));
  tb.appendChild(el('tbody',{},mine.map(r=>{
    const m=M.find(x=>x.bab===r.bab);
    return el('tr',{},
      el('td',{class:'mono',style:'font-size:.8rem;white-space:nowrap'},tglID(r.waktu)),
      el('td',{},'Bab '+r.bab+' · '+(m?m.judul:'')),
      el('td',{class:'mono'},r.skor+'/'+r.maks),
      el('td',{class:'mono'},r.persen+'%'),
      el('td',{},el('span',{class:'tag '+(r.lulus?'t-green':'t-yellow')},r.lulus?'Lulus':'Belum')));
  })));
  tw.appendChild(tb); app.appendChild(tw);
}

/* ===================== tampilan: instruktur ============================= */
async function vInstruktur(){
  const app=document.getElementById('app'); app.innerHTML='';
  app.appendChild(el('div',{class:'empty'},'Memuat data kelas…'));
  const peserta=await Store.list('peserta'), nilai=await Store.list('nilai'),
        prog=await Store.list('progres'), riw=await Store.list('riwayat');
  const P=Object.keys(peserta).map(id=>Object.assign({id:id},peserta[id]));
  const N=Object.keys(nilai).map(k=>nilai[k]), PR=Object.keys(prog).map(k=>prog[k]),
        RW=Object.keys(riw).map(k=>riw[k]);
  app.innerHTML='';

  if(S.lihat){ /* rincian satu peserta */
    const p=P.find(x=>x.id===S.lihat); if(!p){S.lihat=null;return render()}
    const nm=N.filter(n=>n.pid===p.id), rw=RW.filter(r=>r.pid===p.id).sort((a,b)=>b.waktu-a.waktu);
    app.appendChild(el('div',{class:'crumb'},el('button',{onclick:()=>pergi('instruktur',{lihat:null})},'← Daftar peserta')));
    app.appendChild(el('h2',{class:'page'},p.nama));
    app.appendChild(el('p',{class:'sub'},'Satuan '+p.kode+' · terakhir aktif '+tglID(p.aktif)));
    const lulus=nm.filter(n=>n.lulus).length;
    const rata=nm.length?Math.round(nm.reduce((a,b)=>a+b.persen,0)/nm.length):0;
    const st=el('div',{class:'grid g4',style:'margin-bottom:18px'});
    [[lulus+'/'+M.length,'Modul lulus'],[PR.filter(x=>x.pid===p.id).length+'/'+M.length,'Modul dibaca'],
     [rata+'%','Rata-rata'],[rw.length,'Percobaan']].forEach(([n,l])=>
      st.appendChild(el('div',{class:'stat'},el('div',{class:'n'},String(n)),el('div',{class:'l'},l))));
    app.appendChild(st);

    const tw=el('div',{class:'tblWrap'}),tb=el('table');
    tb.appendChild(el('thead',{},el('tr',{},['Bab','Modul','Dibaca','Nilai','Hasil'].map(h=>el('th',{},h)))));
    tb.appendChild(el('tbody',{},M.map(m=>{
      const n=nm.find(x=>x.bab===m.bab), d=PR.find(x=>x.pid===p.id&&x.bab===m.bab);
      return el('tr',{},
        el('td',{class:'mono'},String(m.bab)),
        el('td',{},m.judul),
        el('td',{},d?el('span',{class:'tag t-blue'},'Ya'):el('span',{class:'tag t-dim'},'Belum')),
        el('td',{class:'mono'},n?n.persen+'%':'—'),
        el('td',{},n?el('span',{class:'tag '+(n.lulus?'t-green':'t-yellow')},n.lulus?'Lulus':'Belum'):T('—')));
    })));
    tw.appendChild(tb); app.appendChild(tw);

    const sk=rw.filter(r=>r.jawabSkenario&&r.jawabSkenario.trim());
    const s=el('div',{class:'sec'});
    s.appendChild(el('h3',{},'Jawaban analisis skenario untuk ditinjau'));
    if(!sk.length)s.appendChild(el('div',{class:'card empty'},'Belum ada jawaban skenario.'));
    else sk.slice(0,20).forEach(r=>{
      const m=M.find(x=>x.bab===r.bab);
      s.appendChild(el('div',{class:'card',style:'margin-bottom:12px'},
        el('div',{class:'qmeta'},el('span',{class:'tag t-dim'},'Bab '+r.bab),
          el('span',{class:'tag t-dim'},tglID(r.waktu)),
          el('span',{class:'tag '+(r.persen>=AMBANG?'t-green':'t-yellow')},r.persen+'%')),
        el('div',{style:'font-weight:500;margin-bottom:8px;font-size:.93rem'},m?m.kuis.skenario[0].t:''),
        el('div',{style:'white-space:pre-wrap;font-size:.92rem'},r.jawabSkenario),
        el('div',{class:'alasan'},el('b',{},'Jawaban acuan'),T(m?m.kuis.skenario[0].model:'')),
        tombolTinjau(r)));
    });
    app.appendChild(s);
    return;
  }

  /* daftar kelas */
  const kelas=[...new Set(P.map(p=>p.kode))].sort();
  let filter=S.tab==='ikhtisar'?'':S.tab;
  app.appendChild(el('h2',{class:'page'},'Dasbor instruktur'));
  app.appendChild(el('p',{class:'sub'},P.length+' peserta terdaftar pada '+kelas.length+' kode satuan'));

  const tabs=el('div',{class:'tabs'});
  tabs.appendChild(el('button',{class:filter===''?'on':'',onclick:()=>pergi('instruktur',{tab:'ikhtisar'})},'Semua satuan'));
  kelas.forEach(k=>tabs.appendChild(el('button',{class:filter===k?'on':'',onclick:()=>pergi('instruktur',{tab:k})},k)));
  app.appendChild(tabs);

  const Pf=filter?P.filter(p=>p.kode===filter):P;
  const Nf=N.filter(n=>Pf.some(p=>p.id===n.pid));
  const rataKelas=Nf.length?Math.round(Nf.reduce((a,b)=>a+b.persen,0)/Nf.length):0;
  const tuntas=Pf.filter(p=>N.filter(n=>n.pid===p.id&&n.lulus).length===M.length).length;
  const st=el('div',{class:'grid g4',style:'margin-bottom:18px'});
  [[Pf.length,'Peserta'],[Nf.length,'Evaluasi dikerjakan'],[rataKelas+'%','Rata-rata nilai'],[tuntas,'Tuntas 19 modul']]
    .forEach(([n,l])=>st.appendChild(el('div',{class:'stat'},el('div',{class:'n'},String(n)),el('div',{class:'l'},l))));
  app.appendChild(st);

  if(!Pf.length){ app.appendChild(el('div',{class:'card empty'},'Belum ada peserta. Bagikan tautan LMS dan kode satuan kepada peserta.')); }
  else {
    const tw=el('div',{class:'tblWrap'}),tb=el('table');
    tb.appendChild(el('thead',{},el('tr',{},['Nama','Satuan','Kemajuan','Lulus','Rata-rata','Terakhir aktif',''].map(h=>el('th',{},h)))));
    tb.appendChild(el('tbody',{},Pf.sort((a,b)=>(b.aktif||0)-(a.aktif||0)).map(p=>{
      const nm=N.filter(n=>n.pid===p.id), lulus=nm.filter(n=>n.lulus).length;
      const rata=nm.length?Math.round(nm.reduce((a,b)=>a+b.persen,0)/nm.length):0;
      const bar=el('div',{class:'prog',style:'width:110px'},el('i',{style:'width:'+(lulus/M.length*100)+'%'}));
      return el('tr',{},
        el('td',{style:'font-weight:500'},p.nama),
        el('td',{class:'mono',style:'font-size:.82rem'},p.kode),
        el('td',{},bar),
        el('td',{class:'mono'},lulus+'/'+M.length),
        el('td',{class:'mono'},nm.length?rata+'%':'—'),
        el('td',{style:'font-size:.8rem;color:var(--dim);white-space:nowrap'},tglID(p.aktif)),
        el('td',{},el('button',{class:'sm',onclick:()=>pergi('instruktur',{lihat:p.id})},'Rincian')));
    })));
    tw.appendChild(tb); app.appendChild(tw);
  }

  /* modul tersulit */
  const perBab=M.map(m=>{const nm=N.filter(n=>n.bab===m.bab);
    return {bab:m.bab,judul:m.judul,n:nm.length,rata:nm.length?Math.round(nm.reduce((a,b)=>a+b.persen,0)/nm.length):null}})
    .filter(x=>x.n>0).sort((a,b)=>a.rata-b.rata).slice(0,5);
  if(perBab.length){
    const s=el('div',{class:'sec'});
    s.appendChild(el('h3',{},'Modul dengan nilai rata-rata terendah'));
    const tw=el('div',{class:'tblWrap'}),tb=el('table');
    tb.appendChild(el('thead',{},el('tr',{},['Bab','Modul','Dikerjakan','Rata-rata'].map(h=>el('th',{},h)))));
    tb.appendChild(el('tbody',{},perBab.map(x=>el('tr',{},
      el('td',{class:'mono'},String(x.bab)),el('td',{},x.judul),
      el('td',{class:'mono'},String(x.n)),
      el('td',{},el('span',{class:'tag '+(x.rata>=AMBANG?'t-green':'t-yellow')},x.rata+'%'))))));
    tw.appendChild(tb); s.appendChild(tw); app.appendChild(s);
  }
}

function tombolTinjau(r){
  if(Store.mode!=='supabase'||!r.baris) return el('div',{class:'hint'},'Penandaan tinjauan tersedia setelah Supabase terhubung.');
  if(r.ditinjau) return el('div',{class:'row',style:'margin-top:10px'},
    el('span',{class:'tag t-green'},'Sudah ditinjau'), r.catatan?el('span',{class:'hint'},r.catatan):null);
  const inp=el('input',{type:'text',placeholder:'Catatan instruktur, boleh dikosongkan'});
  const b=el('button',{class:'sm pri',onclick:async()=>{
    b.disabled=true; b.textContent='Menyimpan…';
    const ok=await Store.tandaiTinjau(r.baris,inp.value.trim());
    b.textContent= ok?'Ditandai':'Gagal'; if(ok)r.ditinjau=true;
  }},'Tandai sudah ditinjau');
  return el('div',{class:'row',style:'margin-top:10px'},el('div',{style:'flex:1;min-width:180px'},inp),b);
}

/* ===================== tampilan: administrator ========================== */
async function vAdmin(){
  const app=document.getElementById('app'); app.innerHTML='';
  app.appendChild(el('div',{class:'empty'},'Memuat data sistem…'));
  const peserta=await Store.list('peserta'), nilai=await Store.list('nilai'),
        prog=await Store.list('progres'), riw=await Store.list('riwayat');
  const P=Object.keys(peserta).map(id=>Object.assign({id:id},peserta[id]));
  const N=Object.keys(nilai).map(k=>nilai[k]), RW=Object.keys(riw).map(k=>riw[k]);
  app.innerHTML='';
  app.appendChild(el('h2',{class:'page'},'Dasbor administrator'));
  app.appendChild(el('p',{class:'sub'},'Pengelolaan satuan, akses, dan data LMS'));

  app.appendChild(el('div',{class:'notice '+(Store.mode==='supabase'?'n-blue':'n-yellow')},
    Store.mode==='supabase'
      ? 'Data tersimpan di proyek Supabase Anda. Kunci anon bersifat publik; pengamanannya bersandar pada kebijakan RLS di basis data.'
      : 'Supabase belum terhubung. Isi berkas config.js dengan URL dan kunci anon proyek Anda; sementara itu data tersimpan di peramban perangkat ini saja.'));

  const kelas={}; P.forEach(p=>{ kelas[p.kode]=kelas[p.kode]||[]; kelas[p.kode].push(p) });
  const st=el('div',{class:'grid g4',style:'margin-bottom:18px'});
  [[Object.keys(kelas).length,'Kode satuan'],[P.length,'Peserta'],[N.length,'Nilai tersimpan'],[RW.length,'Riwayat percobaan']]
    .forEach(([n,l])=>st.appendChild(el('div',{class:'stat'},el('div',{class:'n'},String(n)),el('div',{class:'l'},l))));
  app.appendChild(st);

  const s1=el('div',{class:'sec'});
  s1.appendChild(el('h3',{},'Rekap per satuan'));
  if(!Object.keys(kelas).length)s1.appendChild(el('div',{class:'card empty'},'Belum ada satuan terdaftar.'));
  else{
    const tw=el('div',{class:'tblWrap'}),tb=el('table');
    tb.appendChild(el('thead',{},el('tr',{},['Kode satuan','Peserta','Evaluasi','Rata-rata','Tuntas'].map(h=>el('th',{},h)))));
    tb.appendChild(el('tbody',{},Object.keys(kelas).sort().map(k=>{
      const ps=kelas[k], ns=N.filter(n=>ps.some(p=>p.id===n.pid));
      const rata=ns.length?Math.round(ns.reduce((a,b)=>a+b.persen,0)/ns.length):0;
      const tuntas=ps.filter(p=>N.filter(n=>n.pid===p.id&&n.lulus).length===M.length).length;
      return el('tr',{},el('td',{class:'mono'},k),el('td',{class:'mono'},String(ps.length)),
        el('td',{class:'mono'},String(ns.length)),el('td',{class:'mono'},ns.length?rata+'%':'—'),
        el('td',{class:'mono'},String(tuntas)));
    })));
    tw.appendChild(tb); s1.appendChild(tw);
  }
  app.appendChild(s1);

  const s2=el('div',{class:'sec'});
  s2.appendChild(el('h3',{},'Kode satuan'));
  const kodeBaru=el('input',{type:'text',placeholder:'Contoh: GKL-II',style:'text-transform:uppercase'});
  const namaBaru=el('input',{type:'text',placeholder:'Nama satuan, boleh dikosongkan'});
  const pesan2=el('div',{class:'hint'});
  const daftarKelas=el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;margin-top:12px'});
  Object.keys(kelas).sort().forEach(k=>daftarKelas.appendChild(el('span',{class:'tag t-blue'},k+' · '+kelas[k].length+' peserta')));
  s2.appendChild(el('div',{class:'card'},
    el('div',{class:'grid g2'},
      el('div',{class:'field',style:'margin:0'},el('label',{},'Kode satuan baru'),kodeBaru),
      el('div',{class:'field',style:'margin:0'},el('label',{},'Nama satuan'),namaBaru)),
    el('div',{class:'row',style:'margin-top:14px'},
      el('button',{class:'pri',onclick:async()=>{
        const k=kodeBaru.value.trim().toUpperCase();
        if(k.length<2){pesan2.textContent='Isi kode satuan.';return}
        await Store.set('kelas',k.toLowerCase(),{kode:k,nama_satuan:namaBaru.value.trim()||null});
        pesan2.textContent='Kode '+k+' ditambahkan. Bagikan kepada peserta bersama tautan LMS.';
        kodeBaru.value=''; namaBaru.value='';
      }},'Tambah kode satuan')),
    pesan2, daftarKelas,
    el('div',{class:'notice n-blue',style:'margin:14px 0 0'},
      'Peserta hanya dapat mendaftar pada kode satuan yang sudah ada di sini. Kode yang tidak terdaftar akan ditolak.')));
  app.appendChild(s2);

  const s3=el('div',{class:'sec'});
  s3.appendChild(el('h3',{},'Data peserta'));
  if(P.length){
    const tw=el('div',{class:'tblWrap'}),tb=el('table');
    tb.appendChild(el('thead',{},el('tr',{},['Nama','Satuan','Lulus','Terakhir aktif',''].map(h=>el('th',{},h)))));
    tb.appendChild(el('tbody',{},P.sort((a,b)=>(b.aktif||0)-(a.aktif||0)).map(p=>{
      const lulus=N.filter(n=>n.pid===p.id&&n.lulus).length;
      return el('tr',{},el('td',{},p.nama),el('td',{class:'mono'},p.kode),
        el('td',{class:'mono'},lulus+'/'+M.length),
        el('td',{style:'font-size:.8rem;color:var(--dim);white-space:nowrap'},tglID(p.aktif)),
        el('td',{},el('button',{class:'sm',onclick:async()=>{
          if(!confirmBox('Hapus peserta '+p.nama+' beserta nilai dan riwayatnya?'))return;
          await Store.hapus('peserta',p.id);
          for(const m of M){ await Store.hapus('nilai',p.id+'__'+m.bab); await Store.hapus('progres',p.id+'__'+m.bab) }
          for(const r of RW.filter(x=>x.pid===p.id)) await Store.hapus('riwayat',r.pid+'__'+r.bab+'__'+r.waktu);
          render();
        }},'Hapus')));
    })));
    tw.appendChild(tb); s3.appendChild(tw);
  } else s3.appendChild(el('div',{class:'card empty'},'Belum ada peserta.'));
  app.appendChild(s3);

  const s4=el('div',{class:'sec'});
  s4.appendChild(el('h3',{},'Ekspor data nilai'));
  const area=el('textarea',{readonly:true,style:'font-family:JetBrains Mono,monospace;font-size:.78rem;min-height:150px'});
  const csv=['nama,satuan,bab,skor,maks,persen,lulus,waktu'].concat(
    N.sort((a,b)=>a.nama<b.nama?-1:1).map(n=>[n.nama,n.kode,n.bab,n.skor,n.maks,n.persen,n.lulus?'ya':'tidak',
      new Date(n.waktu).toISOString()].map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(','))).join('\n');
  area.value=csv;
  s4.appendChild(el('div',{class:'card'},
    el('div',{class:'hint',style:'margin-bottom:10px'},'Format CSV, siap disalin ke pengolah angka.'),
    area,
    el('div',{class:'row',style:'margin-top:12px'},
      el('button',{onclick:()=>{area.select();try{document.execCommand('copy')}catch(e){}}},'Pilih dan salin'),
      el('button',{class:'pri',onclick:async()=>{
        try{ const d=await claude.use('downloads');
          if(d){ await d.save({filename:'nilai-lms-drone.csv',data:csv}); return } }catch(e){}
        area.select();
      }},'Unduh CSV'))));
  app.appendChild(s4);
}
function confirmBox(t){ return window.confirm ? (window.confirm(t)||false) : true }

/* ------------------------------- kerangka ------------------------------- */
function render(){
  const who=document.getElementById('who'), keluar=document.getElementById('btnKeluar');
  if(S.peran){
    keluar.hidden=false;
    const nm=S.peran==='peserta'?S.peserta.nama:((S.akun&&S.akun.nama)||(S.peran==='instruktur'?'Instruktur':'Administrator'));
    const sub=S.peran==='peserta'?('Satuan '+S.peserta.kode):(Store.mode==='supabase'?'Supabase':'Data lokal');
    who.innerHTML='<b>'+esc(nm)+'</b>'+esc(sub);
  } else { keluar.hidden=true; who.innerHTML='' }
  const v=S.view;
  if(!S.peran) return vMasuk();
  if(v==='beranda')return vBeranda();
  if(v==='modul')return vModul();
  if(v==='kuis')return vKuis();
  if(v==='hasil')return vHasil();
  if(v==='riwayat')return vRiwayat();
  if(v==='instruktur')return vInstruktur();
  if(v==='admin')return vAdmin();
  return vMasuk();
}
document.getElementById('btnKeluar').onclick=()=>{ LS.del('sesi'); Store.keluarAkun(); S={peran:null,peserta:null,akun:null,view:'masuk',bab:null,kuis:null,lihat:null,tab:'ikhtisar'}; render() };
document.getElementById('btnTema').onclick=()=>{
  const r=document.documentElement, now=r.getAttribute('data-theme');
  const gelap=now?now==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  r.setAttribute('data-theme',gelap?'light':'dark');
  try{localStorage.setItem('lmsdrone_tema',gelap?'light':'dark')}catch(e){}
};
try{ const t=localStorage.getItem('lmsdrone_tema'); if(t)document.documentElement.setAttribute('data-theme',t) }catch(e){}

(async function mulai(){
  document.getElementById('app').innerHTML='<div class="empty">Menyiapkan LMS…</div>';
  await Store.init();
  if(muatSesi()){ S.view = S.peran==='peserta'?'beranda':(S.peran==='instruktur'?'instruktur':'admin') }
  render();
})();
window.__LMS={S:()=>S,Store:Store,masuk:(n,k)=>{S.peran='peserta';S.peserta={id:k.toLowerCase()+'__'+slug(n),nama:n,kode:k};simpanSesi();pergi('beranda')}};

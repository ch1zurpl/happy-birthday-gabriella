/* ============ EDIT DI SINI ============ */
const CONFIG = {
  name: "kakak cantik",
  from: "geby",
  password: "71204",
  hint: "password spesial buat kamu",
  bgm: "",                         // contoh: "music.mp3" (taruh di folder yang sama)
  spotifyTrackId: "https://open.spotify.com/search/Always%20Daniel%20Caesar",
  surprises: [
    "i loveee youu",
    "peluk dan cium dari aku, kapan pun kamu mau.",
    "satu hari penuh dimanja, no debat!"
  ],
  note: [
    "selamat ulang tahun yaa, sayang. semoga di umur baru ini kamu selalu sehat, bahagia, dan dikelilingi hal-hal baik. aku senang bisa nemenin kamu sampai hari ini.",
    `happyy birthdayyy kakak cantikkk!!!! wish u all the best yappss, terimakasih sudah lahirr di dunia ini dan bertemuu sayaaa dan menjadi orang yang selalu sayang sayangin saya setiap hari. semogaa apa yang kamu mau semua nya terwujud, selalu sehatt, dan setiap langkah mu dimudahkan yaaa!!

saya sangat beruntung bisa kenal dengan kamu D. Gabriella koespadi or... should i say sayang?? hahahaha, kamu selalu berhasil membuat ku tersenyum sayang. the way you laugh, the way you calming me down when i get badmood, the way you always teach me all the good things, and the way you always be there for me. bahkan disaat saya jahil dan tengil kepadamu kamu tetap sabar dan selalu meladeni ku apapun yang terjadi mwhehehe.

i'm proud of you sayang and always does, i'll always support you no matter what. and i hope, kedepan nya kita akan bareng terus, dan berbagi banyak cerita lagi. happy birthday, kakak cantik!! i love you muchh`
  ]
};
/* ====================================== */

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const screens = $$('.screen'); let cur = 0;

function go(i){
  screens[cur].classList.remove('active'); cur = i; screens[cur].classList.add('active');
  const id = screens[cur].id;
  if (id === 's-cake') startMic();
  if (id === 's-final') startPile();
}
const next = () => go(cur + 1);
$$('[data-next]').forEach(b => b.onclick = () => { startBgm(); next(); });

/* isi teks dari CONFIG */
$('#nameText').textContent = CONFIG.name;
$('#fromText').textContent = CONFIG.from;
$('#hintText').textContent = CONFIG.hint;
$('#birthdayNote').textContent = CONFIG.note[0];
$('#prettyNote').textContent = CONFIG.note[1];

/* jam real-time */
(function tick(){
  const d = new Date();
  $('#clock').textContent = d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}) + ' · ' + d.toLocaleDateString('en-US',{weekday:'short'});
  setTimeout(tick, 1000);
})();

/* dekorasi jatuh (hati, bintang) */
setInterval(() => {
  const e = document.createElement('span'); e.className = 'fl';
  e.textContent = ['💙','✨','⭐','🩵'][Math.random()*4|0];
  e.style.left = Math.random()*100 + '%'; e.style.fontSize = 10 + Math.random()*14 + 'px';
  e.style.animationDuration = 8 + Math.random()*8 + 's';
  $('#bg').appendChild(e); setTimeout(() => e.remove(), 17000);
}, 900);

/* musik latar (opsional) */
function startBgm(){ const a = $('#bgm'); if (CONFIG.bgm && !a.src) { a.src = CONFIG.bgm; a.volume = .5; a.play().catch(()=>{}); } }

/* 1. loading -> password */
setTimeout(next, 2800);

/* 2. password */
let input = '', wrong = 0;
function drawDots(){ $('#dots').textContent = [...Array(5)].map((_, i) => i < input.length ? '💙' : '♡').join(' '); }
drawDots();
'1234567890'.split('').forEach(n => {
  const b = document.createElement('button'); b.textContent = n;
  b.onclick = () => {
    if (input.length >= 5) return;
    input += n; drawDots();
    if (input.length === 5) setTimeout(() => {
      if (input === CONFIG.password) { startBgm(); next(); }
      else {
        wrong++; input = ''; drawDots();
        $('#s-pass .card').classList.remove('shake'); void $('#s-pass .card').offsetWidth; $('#s-pass .card').classList.add('shake');
        if (wrong >= 2) { $('#hint').style.visibility = 'visible'; $('#toast').hidden = true; }
      }
    }, 200);
  };
  $('#pad').appendChild(b);
});

/* 4. tombol "ngga ah" */
$('#noBtn').onclick = e => { $('#warn').hidden = false; e.target.style.display = 'none'; };

/* 5. kue & lilin */
let micOn = false;
const flames = $$('.flame');
function checkOut(){
  if (flames.every(f => f.classList.contains('out'))) {
    $('#cakeText').innerHTML = 'yeay! semoga semua doa kamu<br>terkabul ya sayang?';
    $('#cakeHint').hidden = true; $('#cakeNext').hidden = false;
  }
}
flames.forEach(f => f.onclick = () => { f.classList.add('out'); checkOut(); });
async function startMic(){
  if (micOn) return; micOn = true;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    const ctx = new AudioContext(), an = ctx.createAnalyser(); an.fftSize = 512;
    ctx.createMediaStreamSource(stream).connect(an);
    const buf = new Uint8Array(an.fftSize); let loud = 0;
    (function loop(){
      an.getByteTimeDomainData(buf);
      const v = Math.max(...buf.map(x => Math.abs(x - 128)));
      loud = v > 45 ? loud + 1 : 0;
      if (loud > 6) { flames.forEach((f, i) => setTimeout(() => { f.classList.add('out'); checkOut(); }, i*250)); stream.getTracks().forEach(t => t.stop()); return; }
      if (!flames.every(f => f.classList.contains('out'))) requestAnimationFrame(loop);
    })();
  } catch(e) { /* mic ditolak: pakai tap */ }
}

/* 6. gauge */
const values = [42, 67, 88, 100]; let tries = 0;
$('#gaugeBtn').onclick = () => {
  const v = values[Math.min(tries++, values.length - 1)];
  $('#needle').style.transform = `rotate(${-90 + v*1.8}deg)`;
  $('#arc').setAttribute('stroke-dasharray', `${v} 100`);
  let n = parseInt($('#pct').textContent), t = setInterval(() => {
    n += n < v ? 1 : -1; $('#pct').textContent = n + '%'; if (n === v) clearInterval(t);
  }, 15);
  if (v === 100) { $('#gaugeBtn').hidden = true; $('#gaugeNext').hidden = false; }
};

/* 7. hadiah */
let caught = 0;
$$('.gift').forEach((g, i) => g.onclick = () => {
  g.classList.add('done'); caught++; $('#giftCount').textContent = caught;
  $('#mTitle').textContent = `surprise #${i + 1}`; $('#mText').textContent = CONFIG.surprises[i];
  $('#modal').hidden = false;
});
$('#mClose').onclick = () => { $('#modal').hidden = true; if (caught === 3) $('#giftNext').hidden = false; };

/* 10. tumpukan kartu */
let pileTimer;
function startPile(){
  const pile = $('#pile'); pile.innerHTML = ''; let n = 0;
  pileTimer = setInterval(() => {
    const c = document.createElement('div'); c.className = 'mini';
    c.innerHTML = `<span>from ${CONFIG.from}</span><b>i love you 💗</b>`;
    c.style.left = Math.random() * 60 + '%'; c.style.top = Math.random() * 75 + '%';
    c.style.transform = `rotate(${Math.random()*24 - 12}deg)`;
    pile.appendChild(c);
    if (++n > 30) clearInterval(pileTimer);
  }, 350);
}
$('#restart').onclick = () => { clearInterval(pileTimer); location.reload(); };
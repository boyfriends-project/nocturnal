const toneList = [
  { no: 1, name: 'アウロラ', meaning: '夜明け' },
  { no: 2, name: 'ヴァリオン', meaning: 'チャレンジ' },
  { no: 3, name: 'エクスパンサ', meaning: '広がり' },
  { no: 4, name: 'クエストラ', meaning: '探求' },
  { no: 5, name: 'ルーミナ', meaning: '輝き' },
  { no: 6, name: 'エクイリア', meaning: '調和' },
  { no: 7, name: 'ミスティア', meaning: '神秘' },
  { no: 8, name: 'フルーラ', meaning: '流れ' },
  { no: 9, name: 'メンターラ', meaning: '導師' },
  { no: 10, name: 'テンプレア', meaning: '調律' },
  { no: 11, name: 'リベリア', meaning: '解放' },
  { no: 12, name: 'ネクサリア', meaning: '結び' },
  { no: 13, name: 'パルフェリア', meaning: '完成' },
];

const container = document.getElementById('tone-container');

toneList.forEach(tone => {
  const section = document.createElement('section');
  section.className = 'tone-item';
  section.innerHTML = `
    <small>TONE ${String(tone.no).padStart(2,"0")}</small><h2>${tone.name}</h2><p>${tone.meaning}</p>
    <audio aria-label="${tone.name}を再生" controls preload="none" src="../audio/tone${tone.no}.mp3"></audio>
    <a class="dlBtn" href="../audio/tone${tone.no}.mp3" download aria-label="${tone.name}をMP3でダウンロード">MP3ダウンロード</a>
  `;
  container.appendChild(section);
});

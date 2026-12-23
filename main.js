



// ============================================
//  SolarJewel – main.js  (rev.14  2025‑07‑12)
//  * fully expanded, no ellipsis, no optional‑chain assignment
// ============================================

/* 宝石キャラ対応表 --------------------------- */

const jewelToBF = {
  セレナイト: { name: "水無月", image: "bf_minazuki.png", line: "【水無月】この占いで分かるのは、君を映し出す宝石と、その宝石に呼応する「心の音（Tone）」だよ。<br>Toneは、生まれた日に授けられた使命や役割を表す音楽なんだ。<br>宝石には神々が宿っていて、「ジュエルサイクル」という巡りの中で、日ごとに世界を旅しているんだよ。<br>あっ―君の宝石は、僕と全く同じ宝石なんだね！なんだか嬉しいな。" },
  ホワイトラブラドライト: { name: "水無月", image: "bf_minazuki.png", line: "【水無月】この占いで分かるのは、君を映し出す宝石と、その宝石に呼応する「心の音（Tone）」だよ。<br>Toneは、生まれた日に授けられた使命や役割を表す音楽なんだ。<br>宝石には神々が宿っていて、「ジュエルサイクル」という巡りの中で、日ごとに世界を旅しているんだよ。<br>あっ―君の宝石は、どうやら僕と同じ白色みたいだね。" },
  パール: { name: "水無月", image: "bf_minazuki.png", line: "【水無月】この占いで分かるのは、君を映し出す宝石と、その宝石に呼応する「心の音（Tone）」だよ。<br>Toneは、生まれた日に授けられた使命や役割を表す音楽なんだ。<br>宝石には神々が宿っていて、「ジュエルサイクル」という巡りの中で、日ごとに世界を旅しているんだよ。<br>あっ―君の宝石は、どうやら僕と同じ白色みたいだね。" },
  ムーンストーン: { name: "水無月", image: "bf_minazuki.png", line: "【水無月】この占いで分かるのは、君を映し出す宝石と、その宝石に呼応する「心の音（Tone）」だよ。<br>Toneは、生まれた日に授けられた使命や役割を表す音楽なんだ。<br>宝石には神々が宿っていて、「ジュエルサイクル」という巡りの中で、日ごとに世界を旅しているんだよ。<br>あっ―君の宝石は、どうやら僕と同じ白色みたいだね。" },
  ロッククリスタル: { name: "水無月", image: "bf_minazuki.png", line: "【水無月】この占いで分かるのは、君を映し出す宝石と、その宝石に呼応する「心の音（Tone）」だよ。<br>Toneは、生まれた日に授けられた使命や役割を表す音楽なんだ。<br>宝石には神々が宿っていて、「ジュエルサイクル」という巡りの中で、日ごとに世界を旅しているんだよ。<br>あっ―君の宝石は、どうやら僕と同じ白色みたいだね。" },

  サファイア: { name: "有栖川", image: "bf_arisugawa.png", line: "【有栖川】この占いでは、あなたの輝きを象徴する宝石と、その宝石に共鳴する「心の音（Tone）」を導き出します。<br>Toneは、あなたが生まれながらに持つ使命や役割を表す音楽です。<br>宝石にはそれぞれ神が宿り、「ジュエルサイクル」と呼ばれる周期で日々、世界を巡っています。<br>どうやら―あなたの宝石は、私と同じ宝石のようですね。素晴らしい。" },
  ラリマー: { name: "有栖川", image: "bf_arisugawa.png", line: "【有栖川】この占いでは、あなたの輝きを象徴する宝石と、その宝石に共鳴する「心の音（Tone）」を導き出します。<br>Toneは、あなたが生まれながらに持つ使命や役割を表す音楽です。<br>宝石にはそれぞれ神が宿り、「ジュエルサイクル」と呼ばれる周期で日々、世界を巡っています。<br>どうやら―あなたの宝石は、私と同じ青の輝きを持っているようですね。" },
  アクアマリン: { name: "有栖川", image: "bf_arisugawa.png", line: "【有栖川】この占いでは、あなたの輝きを象徴する宝石と、その宝石に共鳴する「心の音（Tone）」を導き出します。<br>Toneは、あなたが生まれながらに持つ使命や役割を表す音楽です。<br>宝石にはそれぞれ神が宿り、「ジュエルサイクル」と呼ばれる周期で日々、世界を巡っています。<br>どうやら―あなたの宝石は、私と同じ青の輝きを持っているようですね。" },
  ラピスラズリ: { name: "有栖川", image: "bf_arisugawa.png", line: "【有栖川】この占いでは、あなたの輝きを象徴する宝石と、その宝石に共鳴する「心の音（Tone）」を導き出します。<br>Toneは、あなたが生まれながらに持つ使命や役割を表す音楽です。<br>宝石にはそれぞれ神が宿り、「ジュエルサイクル」と呼ばれる周期で日々、世界を巡っています。<br>どうやら―あなたの宝石は、私と同じ青の輝きを持っているようですね。" },
  セレスタイト: { name: "有栖川", image: "bf_arisugawa.png", line: "【有栖川】この占いでは、あなたの輝きを象徴する宝石と、その宝石に共鳴する「心の音（Tone）」を導き出します。<br>Toneは、あなたが生まれながらに持つ使命や役割を表す音楽です。<br>宝石にはそれぞれ神が宿り、「ジュエルサイクル」と呼ばれる周期で日々、世界を巡っています。<br>どうやら―あなたの宝石は、私と同じ青の輝きを持っているようですね。" },

  ルビー: { name: "朝霧", image: "bf_asagiri.png", line: "【朝霧】この占いじゃあ、お前の輝きを示す宝石と、その宝石に響き合う「心の音（Tone）」が分かるんだ。<br>Toneってのは、お前が生まれた時から持ってる使命や役割を表す音楽だぜ。<br>宝石には神が宿ってて、「ジュエルサイクル」って呼ばれる周期で日替わりで世界を巡ってるんだ。<br>―おぉ！！どうやらお前の宝石は、俺と同じ宝石らしいな！スゲー偶然！" },
  ガーネット: { name: "朝霧", image: "bf_asagiri.png", line: "【朝霧】この占いじゃあ、お前の輝きを示す宝石と、その宝石に響き合う「心の音（Tone）」が分かるんだ。<br>Toneってのは、お前が生まれた時から持ってる使命や役割を表す音楽だぜ。<br>宝石には神が宿ってて、「ジュエルサイクル」って呼ばれる周期で日替わりで世界を巡ってるんだ。<br>―おぉ、どうやらお前の宝石は、俺と同じ赤色らしいな！" },
  レッドコーラル: { name: "朝霧", image: "bf_asagiri.png", line: "【朝霧】この占いじゃあ、お前の輝きを示す宝石と、その宝石に響き合う「心の音（Tone）」が分かるんだ。<br>Toneってのは、お前が生まれた時から持ってる使命や役割を表す音楽だぜ。<br>宝石には神が宿ってて、「ジュエルサイクル」って呼ばれる周期で日替わりで世界を巡ってるんだ。<br>―おぉ、どうやらお前の宝石は、俺と同じ赤色らしいな！" },
  インカローズ: { name: "朝霧", image: "bf_asagiri.png", line: "【朝霧】この占いじゃあ、お前の輝きを示す宝石と、その宝石に響き合う「心の音（Tone）」が分かるんだ。<br>Toneってのは、お前が生まれた時から持ってる使命や役割を表す音楽だぜ。<br>宝石には神が宿ってて、「ジュエルサイクル」って呼ばれる周期で日替わりで世界を巡ってるんだ。<br>―おぉ、どうやらお前の宝石は、俺と同じ赤色らしいな！" },
  レッドカーネリアン: { name: "朝霧", image: "bf_asagiri.png", line: "【朝霧】この占いじゃあ、お前の輝きを示す宝石と、その宝石に響き合う「心の音（Tone）」が分かるんだ。<br>Toneってのは、お前が生まれた時から持ってる使命や役割を表す音楽だぜ。<br>宝石には神が宿ってて、「ジュエルサイクル」って呼ばれる周期で日替わりで世界を巡ってるんだ。<br>―おぉ、どうやらお前の宝石は、俺と同じ赤色らしいな！" },

  アンバー: { name: "二ノ宮", image: "bf_ninomiya.png", line: "【二ノ宮】この占いでは、キミの輝きを示す宝石と、その宝石と響き合う「心の音（Tone）」が分かるんだよ♪<br>Toneは、キミが生まれた日に授かった使命や役割を奏でる音楽なんだ。<br>宝石には神々が宿っていて、「ジュエルサイクル」と呼ばれる周期で日ごとに世界を巡ってるんだって<br>―へぇ、キミの宝石はボクと同じ黄色なんだね！" },
  トパーズ: { name: "二ノ宮", image: "bf_ninomiya.png", line: "【二ノ宮】この占いでは、キミの輝きを示す宝石と、その宝石と響き合う「心の音（Tone）」が分かるんだよ♪<br>Toneは、キミが生まれた日に授かった使命や役割を奏でる音楽なんだ。<br>宝石には神々が宿っていて、「ジュエルサイクル」と呼ばれる周期で日ごとに世界を巡ってるんだって<br>―わぁ！キミの宝石はボクと同じ宝石！！おそろいだね" },
  イエローカルサイト: { name: "二ノ宮", image: "bf_ninomiya.png", line: "【二ノ宮】この占いでは、キミの輝きを示す宝石と、その宝石と響き合う「心の音（Tone）」が分かるんだよ♪<br>Toneは、キミが生まれた日に授かった使命や役割を奏でる音楽なんだ。<br>宝石には神々が宿っていて、「ジュエルサイクル」と呼ばれる周期で日ごとに世界を巡ってるんだって<br>―へぇ、キミの宝石はボクと同じ黄色なんだね！" },
  タイガーアイ: { name: "二ノ宮", image: "bf_ninomiya.png", line: "【二ノ宮】この占いでは、キミの輝きを示す宝石と、その宝石と響き合う「心の音（Tone）」が分かるんだよ♪<br>Toneは、キミが生まれた日に授かった使命や役割を奏でる音楽なんだ。<br>宝石には神々が宿っていて、「ジュエルサイクル」と呼ばれる周期で日ごとに世界を巡ってるんだって<br>―へぇ、キミの宝石はボクと同じ黄色なんだね！" },
  シトリン: { name: "二ノ宮", image: "bf_ninomiya.png", line: "【二ノ宮】この占いでは、キミの輝きを示す宝石と、その宝石と響き合う「心の音（Tone）」が分かるんだよ♪<br>Toneは、キミが生まれた日に授かった使命や役割を奏でる音楽なんだ。<br>宝石には神々が宿っていて、「ジュエルサイクル」と呼ばれる周期で日ごとに世界を巡ってるんだって<br>―へぇ、キミの宝石はボクと同じ黄色なんだね！" },
};


 //汎用関数：キャラ挿入（おすすめアクションの下）
function insertBFMessage(myJewel) {
  const bf = jewelToBF[myJewel];
  if (!bf) return;

 // 既存メッセージ削除（2回目以降対策）
  const old = document.getElementById("bfMessage");
  if(old) old.remove();

// 新しいメッセージ用セクションを作成
  const section = document.createElement("section");
  section.id        = "bfMessage"; // ←★ 目印を付ける
  section.className = "result-section alt";
  
  section.innerHTML = `
<div class="bf-row">
    <span class="portrait-ring"><img src="./images/${bf.image}" loading="lazy" class="bf-voice-img" alt="${bf.name}"></span>
    <div><p class="guide-label">神殿の案内人</p><p class="bf-line-text">${bf.line}</p></div>
</div>
  `;

// ★ result-panel の一番上に挿入
const panel = document.getElementById("result-panel");
  if (panel) {
    panel.insertAdjacentElement("afterbegin", section);
  }
}

 // ここまで ---------------------------  //


const $ = id => document.getElementById(id);

window.addEventListener("DOMContentLoaded", () => {
  const form = $("birth");
  form.addEventListener("submit", event => {
    event.preventDefault();
    calculate();
  });
  form.addEventListener("input", () => {
    $("birthError").textContent = "";
    form.querySelectorAll("[aria-invalid]").forEach(el => el.removeAttribute("aria-invalid"));
  });
});
window.calculate = calculate;

// SOLAR JEWEL：1910年1月1日をKIN250とし、うるう日を含めて数える。
function calculateKin(dateString) {
  if (!/^\d{4,}-\d{2}-\d{2}$/.test(dateString)) return null;
  const [year, month, day] = dateString.split("-").map(Number);
  const base = Date.UTC(1910, 0, 1);
  const target = new Date(0);
  // 西暦1～99年が1900年代に変換されないよう年を直接指定する。
  target.setUTCFullYear(year, month - 1, day);
  if (year < 1 || target.getUTCFullYear() !== year ||
      target.getUTCMonth() !== month - 1 || target.getUTCDate() !== day) return null;

  const days = (target.getTime() - base) / 86400000;
  const mod = (n, m) => ((n % m) + m) % m;
  return mod(249 + days, 260) + 1;
}

function calculate(){
  // ---------- 入力取得 ---------- //
  const fields = [$("birthYear"), $("birthMonth"), $("birthDay")];
  const invalid = (i, text) => {
    $("birthError").textContent = text;
    fields[i].setAttribute("aria-invalid", "true");
    fields[i].focus();
    fields[i].select();
  };
  const [year, month, day] = fields.map(field => {
    field.value = field.value.trim().replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
    return field.value;
  });
  if (!/^\d{4}$/.test(year) || +year === 0) return invalid(0, "年は西暦4桁で入力してください。");
  if (!/^\d{1,2}$/.test(month) || +month < 1 || +month > 12) return invalid(1, "月は1〜12の数字で入力してください。");
  if (!/^\d{1,2}$/.test(day) || +day < 1 || +day > 31) return invalid(2, "日は1〜31の数字で入力してください。");
  const kin = calculateKin([year, month.padStart(2, "0"), day.padStart(2, "0")].join("-"));
  if (kin === null) return invalid(2, "存在しない日付です。生年月日をご確認ください。");
  $("birthError").textContent = "";
  const data = solarData[kin - 1];
  if(!data){ 
    alert("診断データが見つかりません"); 
    return; 
  }

  // ---------- データ展開 ---------- //
  const { myJewel, soulJewel, toneNumber, toneName, toneCatch, toneCatchL, catchcopy, actionText } = data;

  // 宝石神の説明
  const myDesc = diagnosisMessages.goddess[myJewel] ?? "";

  // あなたについて（life/work/money/love）
  const soulData = diagnosisMessages.my[myJewel] ?? {};
  const life  = soulData.life  ?? "";
  const work  = soulData.work  ?? "";
  const money = soulData.money ?? "";
  const love  = soulData.love  ?? "";

  // ---------- DOM 更新 ---------- //
  if ($("result-panel")) {
    $("result-panel").classList.remove("hidden");
  }

  if ($("solarNumber")) {
    $("solarNumber").innerHTML = `
<div class="tone-main">あなたを表す宝石：${myJewel}</div>
      <div class="tone-main">心の音(Tone)：${toneName} ♬ ${toneCatch} </div>
      <div class="tone-lead">ジュエルサイクル：第${kin}番目の生まれ</div>    
    `;
  }

 
  // ソウルクリスタル → 宝石画像（※myJewelを表示する仕様に変更済）
if ($("soulJewelImg")) {
  $("soulJewelImg").setAttribute("src", `./images/jewel/${myJewel}.webp`);
  $("soulJewelImg").setAttribute("loading", "lazy"); // ← 遅延読み込みを追加
}
 // マイクリスタル → 女神画像
  if ($("myJewelImg")) {
    $("myJewelImg").setAttribute("src", `./images/god/${myJewel}神.webp`);
    $("myJewelImg").setAttribute("loading", "lazy");
    solarArtwork($("soulJewelImg"), myJewel, false);
    solarArtwork($("myJewelImg"), myJewel); // ← 遅延読み込みを追加
  }

  $("tonePlayer")?.pause();

  // あなたについて（常にmyJewel基準）
  if ($("soulJewelText")) { 
    $("soulJewelText").innerHTML = `
      <div class="result-section">
        <h2 class="jewel">あなたについて</h2>
        <h3 class="heading">人生全般</h3>
        <p class="desc">${life}</p>
        
        <h3 class="heading">仕事</h3>
        <p class="desc">${work}</p>
        
        <h3 class="heading">お金</h3>
        <p class="desc">${money}</p>
        
        <h3 class="heading">恋愛</h3>
        <p class="desc">${love}</p>
      </div>
    `;
  }
  // 宝石神
  if ($("myJewelText")) { 
    $("myJewelText").innerHTML = `
      <div class="result-section">
        <h2 class="jewel">あなたの守護神について</h2>
        <h3 class="heading">${myJewel}の神話</h3>
        <p class="desc">${myDesc}</p>
      </div>
    `;
  }

  // Tone
if ($("tonePlayerText")) {
  $("tonePlayerText").innerHTML = `
    <div class="result-section">
      <h2 class="jewel">あなたのTone（トーン）</h2>
      <h3 class="heading">Tone.${toneNumber} ${toneName} ♬ ${toneCatch}</h3>
<p>宝石と守護神に共鳴するとき、あなたの心はこんな旋律を奏でます。<br>これは人生全般でのあなたの使命・役割を表しています。その旋律は―<br><br>
${toneCatchL ?? catchcopy ?? ""}</p>

      <audio id="tonePlayer" controls preload="none" aria-label="${toneName}を再生">
        <source id="toneAudioSource" src="./audio/tone${toneNumber}.mp3" type="audio/mpeg" />
        お使いのブラウザでは音声プレーヤーがご利用いただけません。
      </audio>
      <div class="music-links"><a class="dlBtn" href="./audio/tone${toneNumber}.mp3" download>MP3ダウンロード</a><a href="disclaimer.html#music-terms">配布音源 利用規約</a></div>
    </div>
  `;
}


  // おすすめのアクション→あなたの可能性
  if ($("actionText")) {
    $("actionText").innerHTML = `
      <div class="result-section">
　　　　<h2 class="jewel">あなたの中に眠る宝石</h2>
        <h3 class="heading">${soulJewel}</h3>
        <p class="desc">${actionText}</p>
      </div>
    `;
  }

  /* BOYFRIENDS のメッセージを挿入 */
  insertBFMessage(myJewel);
  $("result-panel").scrollIntoView({block:"start"});
}


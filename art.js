/* Original art stays intact for downloads and canvas export. */
const solarArtwork = (() => {
  // Stone: keywords, short name, title with readings
  const labels = {
    アクアマリン:['自由／精神性／ユーモア','エド','深碧[しんぺき]の導星[どうせい]エドワルド'],
    アンバー:['目覚め／理想／開花','ナギ','海皇神[かいおうしん]ナギノミコト'],
    イエローカルサイト:['意思の力／感化／納得','カジ','道拓[みちひらき]の神[かみ]カジノミコト'],
    インカローズ:['成長／教育／社交的','ハオラン','紅誓[こうせい]の覇将軍[はしょうぐん]ハオラン'],
    ガーネット:['情熱／真実の探求／力','タナス','契約[けいやく]の冥王[めいおう]タナクリス'],
    サファイア:['豊かさ／夢／希望','ノクティ','夢紡[ゆめつむ]ぎの幻神[げんしん]ノクティス'],
    シトリン:['太陽の力／責任感／平等','ヒカリカゲ','皇神[すめがみ]ヒカリカゲノミコト'],
    セレスタイト:['変化／嵐／火の力','ライホウ','轟天[ごうてん]の雷帝[らいてい]ライホウ'],
    セレナイト:['直観力／繊細な感性','レヴィ','月光[げっこう]の導神[どうしん]セレヴィス'],
    タイガーアイ:['挑戦／実直／戦い','レグナス','虎眼[こがん]の覇神[はしん]レグナス'],
    トパーズ:['美／調和／均整','ヘリオ','陽翔[ようしょう]の聖神[せいしん]ヘリオディス'],
    パール:['誠実／家族／忠実','ユンロン','天珠[てんじゅ]の龍神[りゅうじん]ユンロン'],
    ホワイトラブラドライト:['橋渡しの力／再生の光','グリム','光虹[ひかりにじ]の橋神[はしがみ]グリムルスト'],
    ムーンストーン:['一途／真面目／真実','アスト','星環[せいかん]の星神[ほしがみ]アストリオス'],
    ラピスラズリ:['知性／見通す力／戦略','ニクス','賢翼[けんよく]の空神[くうしん]オルニクス'],
    ラリマー:['癒し／手の力／理解力','エリュス','蒼環[そうかん]の守帝[しゅてい]エリュシオン'],
    ルビー:['命／包容力／愛情','アグニ','紅焔[こうえん]の戦神[せんじん]アグニオス'],
    レッドカーネリアン:['共鳴／リズム／連帯感','オト','光響[こうきょう]の歌神[うたがみ]ミカヅオト'],
    レッドコーラル:['浄化／革新／流れ','ジュンユー','海哭[かいこく]の大神司[だいしんし]ジュンユー'],
    ロッククリスタル:['秩序／鏡／調和','ヴェル','氷鏡[ひょうきょう]の大霊[たいれい]ヴェリミール']
  };
  function display(img, stone, guardian = true) {
    const [keywords, name, title] = labels[stone];
    let frame = img.closest('.solar-art');
    if (!frame) {
      frame = document.createElement('figure');
      frame.className = 'solar-art';
      frame.innerHTML = '<small></small><strong></strong><div class="art-square"></div><figcaption></figcaption>';
      img.replaceWith(frame);
      frame.querySelector('.art-square').append(img);
    }
    frame.querySelector('small').textContent = guardian ? 'GUARDIAN' : 'SOLAR JEWEL';
    frame.querySelector('strong').textContent = guardian ? '守護神　' + name : stone;
    frame.querySelector('figcaption').innerHTML = guardian
      ? title.replace(/([一-龠]+)\[([^\]]+)\]/g, '<ruby>$1<rt>$2</rt></ruby>') : keywords;
    img.alt = guardian ? stone + 'の守護神 ' + name : stone;
  }
  document.querySelectorAll('.gods .thumb, .gallery img[data-full], .origin img').forEach(img => {
    const stone = decodeURIComponent(img.src.split('/').pop()).replace(/神\.webp$/, '');
    if (Object.hasOwn(labels, stone)) display(img, stone);
  });
  return display;
})();

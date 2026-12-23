// 鑑定結果の画像化と共有。入力欄、URLのクエリ、端末のパスは含めない。
(() => {
  const byId = id => document.getElementById(id);
  const canonical = 'https://boyfriends-project.github.io/nocturnal/solar.html';
  const shareURL = encodeURIComponent(canonical);
  byId('shareX').href = 'https://twitter.com/intent/tweet?text=' +
    encodeURIComponent('SOLAR JEWEL｜織部 文 NOCTURNAL') + '&url=' + shareURL;
  byId('shareLine').href = 'https://social-plugins.line.me/lineit/share?url=' + shareURL;

  const save = byId('dlResult');
  const status = byId('saveStatus');
  const preview = byId('savedImage');
  let lastURL, generation = 0;
  const clear = () => {
    generation++;
    preview.hidden = true;
    preview.removeAttribute('src');
    if (lastURL) URL.revokeObjectURL(lastURL);
    lastURL = null;
    status.textContent = '';
    save.disabled = false;
  };
  byId('birth').addEventListener('input', () => {
    clear();
    byId('tonePlayer')?.pause();
    byId('result-panel').classList.add('hidden');
  });
  byId('diagnoseBtn').addEventListener('click', clear);

  // 全文を読みやすく折り返す。高さは文字量に合わせて決める。
  // file: の外部画像を直接描くとブラウザがPNGの書き出しを制限する。
  // ローカルで保存する時だけ、元と同じWebPのデータURLを使用する。
  let localArtReady;
  function loadLocalArt() {
    return localArtReady ??= new Promise((resolve,reject)=>{
      const script = document.createElement('script');
      script.src = './local-result-art.js';
      script.onload = () => resolve(localResultArt);
      script.onerror = () => { localArtReady = null; reject(new Error('local art')); };
      document.head.append(script);
    });
  }

  async function render() {
    const cards = [...document.querySelectorAll('.result-images .solar-art')];
    if (cards.length !== 2) throw new Error('Missing artwork');
    const local = location.protocol === 'file:' ? await loadLocalArt() : null;
    const images = await Promise.all(cards.map(async card=>{
      const img = new Image();
      const src = card.querySelector('img').getAttribute('src');
      img.src = local ? local[src.replace(/^\.\//,'')] : src;
      await img.decode();
      return img;
    }));
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const lines = [];
    const gold = '#e5cfa5';
    let y = 86;
    function block(text, size, color, centered=false) {
      const font = size + 'px "Yu Mincho","Hiragino Mincho ProN",serif';
      ctx.font = font;
      function add(str) {
        lines.push({str,font,color,y,centered});
        y += Math.ceil(size * 1.65);
      }
      for (const paragraph of text.trim().split(/\n+/)) {
        let line = '';
        for (const c of paragraph.trim()) {
          if (line && ctx.measureText(line+c).width > 908 && !'。、！？）」』'.includes(c)) {
            add(line);
            line = '';
          }
          line += c;
        }
        if (line) add(line);
      }
      y += 12;
    }
    block('S O L A R   J E W E L',40,gold,true);
    for (const el of byId('solarNumber').children) block(el.innerText,33,'#f0e9dd',true);
    const artTop = y;
    y += 564;
    for (const el of document.querySelectorAll('#result-panel .result-section:not(#bfMessage) :is(p,h2,h3)')) {
      const title = el.classList.contains('jewel');
      const heading = el.classList.contains('heading');
      y += title?46:heading?16:0;
      block(el.innerText,title?38:heading?32:28,title||heading?gold:'#f0e9dd',title);
    }
    y += 28;
    block('織部 文  |  NOCTURNAL',28,gold,true);
    // 縦長の結果でもスマートフォンの描画メモリを抑える。
    const scale = Math.min(1, 7800/(y+50));
    canvas.width = Math.floor(1080*scale);
    canvas.height = Math.ceil((y+50)*scale);
    ctx.scale(scale,scale);
    ctx.fillStyle='#0c1224';
    ctx.fillRect(0,0,1080,y+50);
    ctx.strokeStyle='#b39661';
    ctx.lineWidth=2;
    ctx.strokeRect(24,24,1032,y+2);
    images.forEach((img,i)=>{
      const x = 305 + i*470;
      const caption = cards[i].querySelector('figcaption').cloneNode(true);
      caption.querySelectorAll('rt').forEach(el=>el.remove());
      ctx.fillStyle='#141f37';
      ctx.fillRect(x-222,artTop,444,548);
      ctx.strokeRect(x-222,artTop,444,548);
      // Match the square crop on the results page, excluding printed labels.
      const side = Math.min(img.naturalWidth,img.naturalHeight)/1.012;
      ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,x-202,artTop+73,404,404);
      ctx.strokeRect(x-202,artTop+73,404,404);
      ctx.textAlign='center';
      ctx.fillStyle='#f0e9dd';
      ctx.font='30px "Yu Mincho","Hiragino Mincho ProN",serif';
      ctx.fillText(cards[i].querySelector('strong').textContent,x,artTop+47,408);
      ctx.fillStyle=gold;
      ctx.font='26px "Yu Mincho","Hiragino Mincho ProN",serif';
      ctx.fillText(caption.textContent,x,artTop+523,408);
    });
    for(const line of lines){
      ctx.font=line.font;
      ctx.fillStyle=line.color;
      ctx.textAlign=line.centered?'center':'left';
      ctx.fillText(line.str,line.centered?540:76,line.y,928);
    }
    return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG')),'image/png'));
  }
  save.addEventListener('click',async()=>{
    clear();
    const token=generation;
    save.disabled=true;
    status.textContent='画像を作成しています…';
    try {
      const blob=await render();
      if(token!==generation)return;
      lastURL=URL.createObjectURL(blob);
      preview.src=lastURL;
      preview.hidden=false;
      const link=document.createElement('a');
      link.href=lastURL;
      link.download='NOCTURNAL-SOLAR-JEWEL.png';
      document.body.appendChild(link);
      link.click();
      link.remove();
      status.textContent='保存が始まらない場合は、下の画像を長押し、または右クリックして保存してください。';
    } catch {
      if(token===generation)status.textContent='画像を作成できませんでした。画像の読み込みを確認して、もう一度お試しください。';
    } finally {
      if(token===generation)save.disabled=false;
    }
  });
})();
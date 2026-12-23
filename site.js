// 全ページ共通。サイト直下と tone/ の両方に対応
(() => {
  const base = new URL('./', document.currentScript.src);
  const url = file => new URL(file, base).href;
  const current = location.pathname.split('/').pop() || 'index.html';
  const main = [
    ['maya.html','古代マヤ暦'],['solar.html','無料占い'],['gods.html','20の守護神'],
    ['char.html','神殿の案内人'],['tone/tones.html','心の音'],
    ['profile.html','織部 文について'],['reading.html','鑑定について']
  ];
  const info = [['about.html','運営者情報'],['privacy.html','プライバシーポリシー'],
    ['disclaimer.html','利用規約・免責事項'],['legal.html','特定商取引法に基づく表記']];
  function links(items) {
    return items.map(([file,name]) => '<a href="'+url(file)+'"'+(file.split('/').pop()===current?' aria-current="page"':'')+'>'+name+'</a>').join('');
  }
  const head=document.createElement('header');
  head.id='sky-header';
  head.innerHTML='<a class="sky-brand" href="'+url('index.html')+'" aria-label="織部 文 NOCTURNAL ホーム">織部 文<span>NOCTURNAL</span></a>'+
    '<button type="button" aria-controls="sky-menu" aria-expanded="false" aria-label="メニューを開く">☰</button>'+
    '<nav id="sky-menu" aria-label="メイン">'+links(main)+'</nav>';
  document.body.prepend(head);
  const foot=document.createElement('footer');
  foot.id='sky-footer';
  foot.innerHTML='<nav aria-label="サイト情報">'+links([['index.html','ホーム'],...info])+'</nav><small>© 織部 文 | NOCTURNAL</small><a href="#sky-header">ページ上部へ ↑</a>';
  document.body.append(foot);
  // 同時再生を避け、別の曲を選ぶと再生中の曲を一時停止する。
  document.addEventListener('play', e=>{
    if (e.target instanceof HTMLAudioElement) {
      document.querySelectorAll('audio').forEach(audio=>{if(audio!==e.target)audio.pause()});
    }
  },true);
  const btn=head.querySelector('button');
  function toggle(open){
    btn.setAttribute('aria-expanded',String(open));
    btn.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
    btn.textContent=open?'×':'☰';
  }
  btn.onclick=()=>toggle(btn.getAttribute('aria-expanded')!=='true');
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && btn.getAttribute('aria-expanded')==='true'){toggle(false);btn.focus()}
  });
  for(const event of ['click','focusin']) document.addEventListener(event,e=>{
    if(!head.contains(e.target)||event==='click' && e.target.closest('a')) toggle(false);
  });
  window.addEventListener('resize',()=>{if(innerWidth>1120)toggle(false)});
})();
 
// GA4: 公開サイトで同意後に読み込む
(() => {
  const id = 'G-587TGTD330';
  if (!/^G-[A-Z0-9]+$/.test(id) || location.origin !== 'https://boyfriends-project.github.io' || !location.pathname.startsWith('/nocturnal/')) return;
  const key = 'nocturnal.analytics.v1';
  let choice;
  try { choice = localStorage.getItem(key); } catch { return; }
  const footer = document.querySelector('#sky-footer nav');
  const panel = document.createElement('section');
  panel.setAttribute('aria-label','アクセス解析の設定');
  panel.style.cssText='position:fixed;bottom:12px;left:50%;transform:translateX(-50%);width:min(560px,94vw);box-sizing:border-box;max-height:70vh;overflow:auto;background:#10192e;color:#fff6e5;border:1px solid #c5a46d;padding:16px;z-index:1000;font:15px/1.8 serif;text-align:center';
  panel.append('サイト改善のため、Google Analyticsで閲覧状況を解析します。Cookieの利用を許可しますか？ お断りいただいても全機能をご利用いただけます。 ');
  const policy = document.createElement('a');
  policy.href=footer.querySelector('a[href$="privacy.html"]').href;
  policy.textContent='プライバシーポリシー';
  policy.style.cssText='color:#efd39a;text-decoration:underline';
  panel.append(policy,document.createElement('br'));
  function button(parent,label,action){
    const b=document.createElement('button');
    b.type='button';b.textContent=label;b.onclick=action;
    b.style.cssText='background:transparent;color:#efd39a;font:inherit;cursor:pointer;position:static;width:auto;'+(parent===panel?'margin:8px 4px 0;padding:8px 12px;border:1px solid #c5a46d':'border:0;padding:0');
    parent.append(b);return b;
  }
  function set(value){
    try {localStorage.setItem(key,value)} catch {}
    panel.hidden=true;
    if(value==='no') window['ga-disable-'+id]=true;
    else if(choice!=='yes') start();
    choice=value; settings.focus();
  }
  const no=button(panel,'許可しない',()=>set('no'));
  button(panel,'許可する',()=>set('yes'));
  const settings=button(footer,'アクセス解析の設定',()=>{panel.hidden=false;no.focus()});
  panel.hidden=!!choice || location.pathname.endsWith('/privacy.html');
  document.body.append(panel);
  let loaded=false;
  function start(){
    window['ga-disable-'+id]=false;
    if(loaded)return;
    loaded=true;
    window.dataLayer=window.dataLayer||[];
    function gtag(){window.dataLayer.push(arguments)}
    gtag('js',new Date());
    gtag('config',id,{page_location:location.origin+location.pathname,page_referrer:'',page_title:document.title,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_path:'/nocturnal/',cookie_domain:'none'});
    const script=document.createElement('script');
    script.async=true;script.referrerPolicy='no-referrer';
    script.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
  }
  if(choice==='yes') start();
})();

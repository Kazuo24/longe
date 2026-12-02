
/* ロンジェ訪問看護リハビリステーション よくある質問チャット
   外部サービス・AI・サーバーを使わない、無料のチャットです。入力内容は保存・送信されません。 */
(function(){
  var TEL='045-567-5747', HOURS='月～土曜日 8:30～17:30';
  var FAQ=[
    {k:['電話','連絡','相談','問い合わせ','問合せ','お問合','メール','フォーム'],
     a:'ご相談は、お電話またはお問い合わせフォームから承っています。\n電話:'+TEL+'(受付時間 '+HOURS+')\nフォーム:contact.html',
     chip:'相談したい'},
    {k:['時間','受付','営業','休み','休日','日曜','土曜','祝日'],
     a:'お電話の受付時間は、'+HOURS+'です。\nお問い合わせフォームは、24時間受け付けています(ご返信は受付時間内になります)。',
     chip:'受付時間'},
    {k:['24時間','夜間','緊急','急変','夜','休日対応','急な'],
     a:'24時間対応で、急な体調変化にも備えています。夜間や休日のご相談も可能です。詳しい体制は、お電話でご案内します。\n※命に関わる緊急のときは、119番に連絡してください。',
     chip:'夜間・緊急の対応'},
    {k:['地域','エリア','対象','藤沢','横浜','どこ','範囲'],
     a:'対象地域は、横浜市・藤沢市を中心としています。お住まいが対象かどうかは、お電話でご確認ください。',
     chip:'対応エリア'},
    {k:['保険','介護保険','医療保険','費用','料金','自己負担','値段','お金','いくら'],
     a:'医療保険・介護保険に対応しています。自己負担などの費用は、状況によって異なるため、お電話またはフォームでご相談ください。',
     chip:'保険・費用'},
    {k:['サービス','内容','できる','点滴','注射','服薬','薬','褥瘡','床ずれ','リハビリ','看取り','ターミナル','認知症','難病','入浴','排泄','食事','家族','介護相談'],
     a:'看護師・リハビリ職が、ご自宅を訪問します。\n・体調管理、病状の観察\n・点滴・注射・褥瘡ケアなどの医療処置(医師の指示に基づく)\n・服薬管理・指導\n・入浴・排泄・食事の支援\n・リハビリテーション\n・認知症・慢性疾患・難病の看護\n・ターミナルケア・看取り支援\n・ご家族への介護相談\n詳しくは、service.html をご覧ください。',
     chip:'サービス内容'},
    {k:['住所','場所','アクセス','地図','どこにある','事業所'],
     a:'{NAME}\n〒245-0024 神奈川県横浜市泉区和泉中央北二丁目7番19号'.replace('{NAME}','ロンジェ訪問看護リハビリステーション'),
     chip:'事業所の場所'},
    {k:['求人','採用','募集','応募','働きたい','スタッフ','仕事'],
     a:'現在、募集中の求人はありません。今後の募集については、お電話('+TEL+')またはフォームでご相談ください。',
     chip:'求人について'},
    {k:['医師','ケアマネ','ケアマネジャー','連携','手続き','依頼','申し込み','利用','始め'],
     a:'医師やケアマネジャーと連携して、訪問看護を行います。ご利用の流れや、必要な手続きは、お電話でご案内します。',
     chip:'利用の流れ'},
    {k:['開設','設立','いつから','会社','理念','沿革'],
     a:'2026年2月に、ロンジェ訪問看護リハビリステーションを設立しました(2025年10月に、株式会社ロンジェビティを設立)。\n「住み慣れた自宅で、安心してその人らしく暮らす」を大切にしています。詳しくは、profile.html をご覧ください。',
     chip:'事業所について'}
  ];
  var FALLBACK='申し訳ありません。そのご質問には、このチャットでは、お答えできません。\nお電話('+TEL+' / '+HOURS+')、またはお問い合わせフォームでご相談ください。';
  function norm(s){return (s||'').toLowerCase().replace(/[\s　、。?？!！]/g,'').replace(/[Ａ-Ｚａ-ｚ０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0);});}
  function answer(q){
    var n=norm(q), best=null, score=0;
    FAQ.forEach(function(f){var s=0;f.k.forEach(function(w){if(n.indexOf(norm(w))>-1)s+=w.length;});if(s>score){score=s;best=f;}});
    return best?best.a:FALLBACK;
  }
  function linkify(text){
    var d=document.createElement('div');
    text.split(/(contact\.html|service\.html|profile\.html|\d{3}-\d{3}-\d{4})/).forEach(function(p){
      if(/^(contact|service|profile)\.html$/.test(p)){var a=document.createElement('a');a.href=p;a.textContent={'contact.html':'お問い合わせフォーム','service.html':'事業内容と特徴のページ','profile.html':'事業所案内のページ'}[p];d.appendChild(a);}
      else if(/^\d{3}-\d{3}-\d{4}$/.test(p)){var a2=document.createElement('a');a2.href='tel:'+p;a2.textContent=p;d.appendChild(a2);}
      else d.appendChild(document.createTextNode(p));
    });
    return d;
  }
  var fab=document.createElement('button');fab.className='chat-fab';fab.type='button';fab.setAttribute('aria-expanded','false');fab.textContent='チャットで質問';
  var panel=document.createElement('section');panel.className='chat-panel';panel.setAttribute('aria-label','よくある質問チャット');
  panel.innerHTML='<div class="chat-head"><span>よくある質問チャット</span><button type="button" aria-label="チャットを閉じる">×</button></div>'+
    '<div class="chat-warn">※ 救急のときは119番へ。このチャットは、一般のご案内です。個人情報や病状は、入力しないでください。</div>'+
    '<div class="chat-log" role="log" aria-live="polite"></div><div class="chips"></div>'+
    '<form class="chat-form"><input type="text" aria-label="質問を入力" placeholder="質問を入力してください" maxlength="100"><button type="submit">送信</button></form>';
  document.body.appendChild(panel);document.body.appendChild(fab);
  var log=panel.querySelector('.chat-log'), chips=panel.querySelector('.chips'), form=panel.querySelector('form'), input=form.querySelector('input');
  function add(cls,text){var m=document.createElement('div');m.className='msg '+cls;if(cls==='bot')m.appendChild(linkify(text));else m.textContent=text;log.appendChild(m);log.scrollTop=log.scrollHeight;}
  function ask(q){add('me',q);setTimeout(function(){add('bot',answer(q));},250);}
  FAQ.forEach(function(f){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=f.chip;b.addEventListener('click',function(){ask(f.chip);});chips.appendChild(b);});
  var started=false;
  function open(o){panel.classList.toggle('open',o);fab.setAttribute('aria-expanded',o);fab.textContent=o?'閉じる':'チャットで質問';
    if(o&&!started){started=true;add('bot','こんにちは。ロンジェ訪問看護リハビリステーションです。\n下のボタンを押すか、質問を入力してください。');}
    if(o)input.focus();}
  fab.addEventListener('click',function(){open(!panel.classList.contains('open'));});
  panel.querySelector('.chat-head button').addEventListener('click',function(){open(false);});
  form.addEventListener('submit',function(e){e.preventDefault();var q=input.value.trim();if(!q)return;input.value='';ask(q);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&panel.classList.contains('open'))open(false);});
})();

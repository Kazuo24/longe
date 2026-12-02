
(function(){
  var t=document.querySelector('.nav-toggle'), n=document.getElementById('gnav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o);t.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');});}
  var f=document.getElementById('contact-form');
  if(f){
    var msg=document.getElementById('form-msg');
    f.addEventListener('submit',function(e){
      e.preventDefault(); msg.className='form-msg'; msg.textContent='';
      var d=new FormData(f);
      if(d.get('botcheck')) return;
      var email=(d.get('email')||'').trim(), email2=(d.get('email2')||'').trim();
      if(!email||!email2||!(d.get('tel')||'').trim()||!(d.get('message')||'').trim()){msg.className='form-msg err';msg.textContent='必須項目を入力してください。';return;}
      if(email!==email2){msg.className='form-msg err';msg.textContent='メールアドレスが一致しません。';return;}
      if(!document.getElementById('agree').checked){msg.className='form-msg err';msg.textContent='プライバシーポリシーへの同意が必要です。';return;}
      var key=f.dataset.key, ep=f.dataset.endpoint;
      if(!key||key.indexOf('YOUR_')===0){msg.className='form-msg err';msg.textContent='現在、フォームの準備中です。お手数ですが、お電話(045-567-5747)でご連絡ください。';return;}
      d.delete('email2'); d.append('access_key',key);
      var btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='送信中…';
      fetch(ep,{method:'POST',headers:{'Accept':'application/json'},body:d}).then(function(r){return r.json();}).then(function(j){
        if(j.success){msg.className='form-msg ok';msg.textContent='送信しました。ありがとうございます。内容を確認して、ご連絡します。';f.reset();}
        else{throw new Error('fail');}
      }).catch(function(){msg.className='form-msg err';msg.textContent='送信できませんでした。お手数ですが、お電話(045-567-5747)でご連絡ください。';})
      .finally(function(){btn.disabled=false;btn.textContent='送信する';});
    });
  }
})();

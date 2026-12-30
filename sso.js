/* Выдаёт одноразовый SSO-токен для amoore-chat по сессии amoore id на amoore.cc.cd. Адрес возврата фиксирован. */
(function(){
var TO=new URLSearchParams(location.search).get('to')==='dev'?'dev':'app',CHAT=TO==='dev'?'https://core.amoore.cc.cd/':'https://chat.amoore.cc.cd/',msg=document.getElementById('msg'),link=document.getElementById('login'),busy=false;
var sb=supabase.createClient('https://wogouiecoigzmxqccnsk.supabase.co','sb_publishable_iGhPrxcxzUuop_bKdy-k7g_zWPzTT8Q',{auth:{storageKey:'amoore-id-landing'}});
async function go(){
 if(busy)return;busy=true;
 var s=(await sb.auth.getSession()).data.session;
 if(!s){msg.textContent='Войдите в amoore ID, затем вернитесь на эту вкладку.';link.hidden=false;busy=false;return}
 var r=await sb.rpc('sso_issue',{p_target:TO});
 if(r.error){msg.textContent='Вход не удался. Обновите страницу.';busy=false;return}
 location.replace(CHAT+'#sso='+r.data);
}
go();addEventListener('focus',go);
})();

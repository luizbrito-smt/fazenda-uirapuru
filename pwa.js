"use strict";
(()=>{let prompt;const button=document.getElementById('installApp'),status=document.getElementById('connectionState');
function installed(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}
function update(){status.textContent=navigator.onLine?'':'Sem conexão — registros salvos neste aparelho';button.hidden=installed()}
addEventListener('online',update);addEventListener('offline',update);update();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;button.textContent='Instalar aplicativo'});
addEventListener('appinstalled',()=>{prompt=null;button.hidden=true});
button.addEventListener('click',async()=>{if(prompt){const p=prompt;prompt=null;await p.prompt();await p.userChoice}else{alert(/iPhone|iPad|iPod/.test(navigator.userAgent)?'No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.':'No Chrome ou Edge, abra o menu do navegador e escolha Instalar aplicativo ou Adicionar à tela inicial. A instalação ficará disponível após o primeiro carregamento completo.')}});
if('serviceWorker' in navigator && window.isSecureContext){addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{status.textContent='Uso offline indisponível. Você pode continuar usando o site online.'}))}
})();

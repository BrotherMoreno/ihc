/* Interacciones mínimas del prototipo */
(function(){
  var d=document, h=d.documentElement;
  function $(s){return d.querySelector(s)}
  function all(s){return [].slice.call(d.querySelectorAll(s))}
  // tamaño de letra A− / A+
  all('[data-fs]').forEach(function(b){b.addEventListener('click',function(){
    h.classList.toggle('xl',b.dataset.fs==='mas')})});
  // ocultar montos
  all('[data-ocultar]').forEach(function(b){b.addEventListener('click',function(){
    var on=d.body.classList.toggle('oculto');b.setAttribute('aria-pressed',on);
    b.textContent=on?'👁 Mostrar':'👁 Ocultar'})});
  // teclado numérico (pantalla 1)
  var monto=$('#monto'),val='';
  all('.keys button').forEach(function(b){b.addEventListener('click',function(){
    var k=b.dataset.k;
    if(k==='del'){val=val.slice(0,-1)}
    else if(k===','){if(val.indexOf('.')<0)val+=val?'.':'0.'}
    else if(!/\.\d\d$/.test(val)&&val.length<8){val+=k}
    monto.textContent='S/ '+(val||'0')})});
  var guardar=$('#guardar'),toast=$('#toast');
  if(guardar)guardar.addEventListener('click',function(){toast.classList.add('on')});
  var des=$('#deshacer');
  if(des)des.addEventListener('click',function(){toast.classList.remove('on');val='';monto.textContent='S/ 0'});
  // simulador (pantalla 2)
  all('[data-efecto]').forEach(function(b){b.addEventListener('click',function(){
    all('[data-efecto]').forEach(function(x){x.setAttribute('aria-pressed','false')});
    b.setAttribute('aria-pressed','true');$('#efecto').textContent=b.dataset.efecto})});
  // confirmación con consecuencias (pantalla 3)
  var mover=$('#mover'),conf=$('#confirma');
  if(mover)mover.addEventListener('click',function(){conf.classList.add('on');$('#res').textContent=''});
  all('[data-conf]').forEach(function(b){b.addEventListener('click',function(){
    $('#res').textContent=b.dataset.conf==='si'?'Listo. Puedes deshacerlo durante 30 segundos o ver el historial.':'No se hizo ningún cambio.';
    conf.classList.remove('on')})});
  // lectura en voz alta
  var voz=$('#voz');
  if(voz)voz.addEventListener('click',function(){
    var t=$('#leer').innerText;
    if('speechSynthesis' in window){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='es-PE';speechSynthesis.speak(u)}})
})();

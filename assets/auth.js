/* ون بيج — أدوات مشتركة للدخول والتسجيل (واجهة بس دلوقتي: مفيش بيانات بتتبعت أو تتخزن) */
document.addEventListener('DOMContentLoaded',function(){
  [].forEach.call(document.querySelectorAll('[data-eye]'),function(b){
    b.addEventListener('click',function(){var i=document.getElementById(b.dataset.eye),s=i.type==='password';i.type=s?'text':'password';b.querySelector('use').setAttribute('href',s?'#i-eye':'#i-eyeoff');var en=document.documentElement.lang==='en';b.setAttribute('aria-label',s?(en?'Hide password':'أخفِ كلمة المرور'):(en?'Show password':'أظهر كلمة المرور'))});
  });
  [].forEach.call(document.querySelectorAll('.fld input'),function(i){
    i.addEventListener('input',function(){var f=i.closest('.fld');f.classList.remove('err');var e=f.nextElementSibling;if(e&&e.classList.contains('er'))e.classList.remove('on')});
  });
});
function opBad(input,msg){
  var f=input.closest('.fld,.picks'); f.classList.remove('err'); void f.offsetWidth; f.classList.add('err');
  var e=f.nextElementSibling; if(e&&e.classList.contains('er')){e.textContent=msg;e.classList.add('on')}
  input.focus&&input.focus();
}

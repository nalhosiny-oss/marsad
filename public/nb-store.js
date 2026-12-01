/* دفتر المختبر في مرصد الفيزياء: تخزين محلي مشترك بين الصفحات (لا يُرسل شيء إلى أي خادم) */
(function(){
  var KEY='marsad-nb-v1';
  function load(){try{var d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&Array.isArray(d.sets))return d}catch(e){}return{sets:[],me:{}}}
  function save(d){try{localStorage.setItem(KEY,JSON.stringify(d));return true}catch(e){return false}}
  function uid(){return 'd'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
  /* يضيف مجموعة بيانات ويعيد معرّفها، أو null إذا امتلأت ذاكرة المتصفح */
  function add(set){var d=load();set.id=set.id||uid();set.when=set.when||new Date().toISOString();set.off=set.off||set.rows.map(function(){return false});
    d.sets.unshift(set);return save(d)?set.id:null}
  /* رسالة تأكيد صغيرة بعد الإرسال إلى الدفتر */
  function toast(el,id){if(!el)return;el.innerHTML=id?'أُضيفت إلى دفترك. <a href="notebook.html#'+id+'">افتح دفتر المختبر</a>':'تعذّر الحفظ: ذاكرة المتصفح ممتلئة أو محظورة. احذف مجموعات قديمة من الدفتر ثم أعد المحاولة.'}
  window.MarsadNB={KEY:KEY,load:load,save:save,add:add,uid:uid,toast:toast};
})();

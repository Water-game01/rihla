/* كوب الرصيد — عنصر قابل لإعادة الاستخدام
   cupHTML(id, size)  يُنشئ الكوب.  setCup(id, pct, label)  يحرّك مستوى الماء (٠..١٠٠). */
const CUP_TOP = 11, CUP_FLOOR = 84;   // حدود الماء داخل الكوب بنسبة من ارتفاع الصورة
/* العلامات الخمس المرسومة على الزجاج = المحطات الخمس (نسبة من ارتفاع الماء) */
const CUP_TICKS = [19, 35, 50.5, 66, 82];
const CUP_BASE = 8;   // مستوى البداية: تذكرة ٢٠٠ لتر (الكوب لا يبدأ فارغًا)
/* مستوى الماء من التقدّم: محطات مكتملة (٠..٥) + جزء المحطة الحالية (٠..١). بعد المحطة الخامسة يكمل إلى الحافة بنسبة النتيجة. */
function cupLevelForStations(done, partial, finalRatio){
  done=Math.max(0,Math.min(5,done|0)); partial=Math.max(0,Math.min(1,+partial||0));
  const at=k=>k<=0?CUP_BASE:CUP_TICKS[k-1];
  if(done>=5) return CUP_TICKS[4] + (100-CUP_TICKS[4])*Math.max(0,Math.min(1,+finalRatio||0));
  return at(done) + (at(done+1)-at(done))*partial;
}
function cupHTML(id, size){
  return `<div class="cup" id="${id}" style="width:${size}px;height:${size}px" role="img" aria-label="رصيدك">
    <div class="cup-water"><div class="cup-level"><svg class="cup-wave" viewBox="0 0 120 12" preserveAspectRatio="none"><path d="M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0z"/></svg></div></div>
    <img class="cup-glass" src="assets/cup.png" alt="">
    <div class="cup-label"></div>
  </div>`;
}
function setCup(id, pct, label){
  const el = typeof id==='string' ? document.getElementById(id) : id; if(!el) return;
  pct = Math.max(0, Math.min(100, +pct||0));
  const h = (CUP_FLOOR - CUP_TOP) * pct / 100;           // ارتفاع الماء بنسبة من الكوب
  const lv = el.querySelector('.cup-level');
  lv.style.height = h + '%';
  el.classList.toggle('full', pct >= 99.5);
  el.classList.toggle('empty', pct <= 0.5);
  const lab = el.querySelector('.cup-label'); if (lab) lab.textContent = label == null ? '' : label;
  el.dataset.pct = pct;
}

/* كوب الرصيد — عنصر قابل لإعادة الاستخدام
   cupHTML(id, size)  يُنشئ الكوب.  setCup(id, pct, label)  يحرّك مستوى الماء (٠..١٠٠). */
const CUP_TOP = 11, CUP_FLOOR = 84;   // حدود الماء داخل الكوب بنسبة من ارتفاع الصورة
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

/* Home top notice: annual leave & training abroad, online only until the clinic reopens */
(function () {
const T = window.TW, { V, ic } = T;
T.S.clinicReopen = 'بعد عيد الفطر (بعد شهر رمضان)';
const notice = () => `<div class="holi" role="note"><div class="wrap"><span class="hic">${ic('globe')}</span><p>نحن حالياً في <b>عطلة سنوية وتكوين خارج البلاد</b>؛ نقدّم الجلسات النفسية <b>أونلاين (Online) فقط</b> في الوقت الراهن، وسنستأنف العمل الحضوري بالعيادة <b>بعد عيد الفطر</b> (بعد شهر رمضان).</p><a class="btn o sm tag" href="#services">احجز أونلاين</a></div></div>`;
const h = V.home; V.home = () => notice() + h();
})();

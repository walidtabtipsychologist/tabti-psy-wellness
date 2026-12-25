/* Editable programme data (Dec 2026). Change values here; pages render from them. Never invent dates, prices or places:
   an empty field shows «يُعلن قريباً». */
window.TW_PROGRAMS = {
  /* «برنامج التحضير النفسي للباك والبيام» — home card + two tracks on #bac.
     status: 'published' → the home card shows «اكتشف البرنامج» (link to url) · 'draft' → text-only status, no link. */
  exam: {
    status: 'published',
    url: '#bac',
    title: 'برنامج التحضير النفسي للباك والبيام',
    line: 'للتحضير النفسي لامتحانَي البكالوريا وشهادة التعليم المتوسط',
    draftLabel: 'البرنامج قيد الإعداد — يُعلن قريباً',
    tracks: [
      { id: 'bac', name: 'البكالوريا (BAC)', who: 'طلبة السنة الثالثة ثانوي', content: '', dates: '', format: '', registration: '' },
      { id: 'bem', name: 'شهادة التعليم المتوسط (BEM)', who: 'تلاميذ السنة الرابعة متوسط', content: '', dates: '', format: '', registration: '' }
    ]
  },
  /* Individual sessions: two kinds shown separately everywhere.
     inPerson.available:false → in-clinic booking is closed (button disabled, notice shown). Set true when the clinic reopens. */
  individual: {
    online: { title: 'جلسة فردية أونلاين', line: 'من بيتك، برابط فيديو خاص · TCC وEMDR' },
    inPerson: { available: false, title: 'جلسة فردية حضورية', notice: 'الجلسات الحضورية متوقفة مؤقتاً حتى عودتنا من العطلة.', resume: 'بعد عيد الفطر (بعد شهر رمضان)' }
  },
  /* PSY SORTIE: shown on #nature until the administrator confirms the garden (then the live value from the backend is used). */
  sortieVenueDefault: 'وهران، قرب الواجهة البحرية'
};

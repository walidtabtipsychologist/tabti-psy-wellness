/* Nature & Psychology — editable content (no redesign needed).

   1) PHOTOS — put REAL, properly licensed photographs here (paths inside the site, e.g. 'assets/nature/hero.jpg').
      Leave '' to show a clearly marked placeholder. Never use stock photos as if they were your past outings.
   2) GALLERY — real photos of YOUR outings only (shown with a lightbox). Empty = the gallery stays hidden.
   3) OUTINGS — status: 'draft' (hidden) · 'upcoming' («التجارب القادمة») · 'past' (archive).
      Leave a logistic field '' until it is confirmed: the page shows «يُعلن قريباً». Never invent dates, places or prices.

   Outing template to copy:
   { id: 'spring-strengths', status: 'draft', season: 'spring',
     title: 'عنوان الخرجة', theme: 'الموضوع النفسي', desc: 'وصف قصير',
     destination: '', date: '', duration: '', profile: 'لمن تناسب هذه الخرجة؟',
     activities: ['meteo', 'walk'],   // ids from the activities showcase, or free text
     photo: '', price: '', places: '' }
*/
window.TW_NATURE = {
  /* contribution per outing in DA (Walid, 8 Dec 2026): inside Oran wilaya = 5000 DA (500,000 centimes); outside Oran not set yet → null = «يُعلن قريباً» */
  pricing: { oran: 5000, outside: null },
  photos: {
    /* Illustrative images supplied by Walid (Dec 2026). The page labels them «صور توضيحية»: they do NOT document past outings. */
    illustrative: true,
    hero: 'assets/nature/hero.webp',
    psychodrama: 'assets/nature/psychodrama.webp',
    cbt: '', act: '',
    activities: { meteo: 'assets/nature/meteo.webp', theatre: 'assets/nature/theatre.webp', values: 'assets/nature/values.webp', senses: 'assets/nature/senses.webp', coop: 'assets/nature/coop.webp', walk: 'assets/nature/walk.webp' }
  },
  gallery: [
    /* { src: 'assets/nature/2027-03-madagh-1.jpg', caption: 'تمرين الحواس الخمس — المداغ، مارس 2027' } */
  ],
  outings: []
};

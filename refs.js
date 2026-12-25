/* Tabti Psy Wellness — «المصادر والمراجع العلمية المعتمدة» at the bottom of every page, chosen by route */
{
const T = window.TW, esc = T.esc;
const R = {
  dsm: 'American Psychiatric Association. (2022). Diagnostic and statistical manual of mental disorders (5th ed., text rev.; DSM-5-TR). American Psychiatric Association Publishing.',
  icd: 'World Health Organization. (2019/2022). International Classification of Diseases, 11th Revision (ICD-11). WHO.',
  ethics: 'American Psychological Association. (2017). Ethical principles of psychologists and code of conduct (2002, amended 2010 and 2016). APA.',
  hofmann: 'Hofmann, S. G., Asnaani, A., Vonk, I. J. J., Sawyer, A. T., & Fang, A. (2012). The efficacy of cognitive behavioral therapy: A review of meta-analyses. Cognitive Therapy and Research, 36(5), 427–440.',
  jbeck: 'Beck, J. S. (2020). Cognitive behavior therapy: Basics and beyond (3rd ed.). Guilford Press.',
  beck79: 'Beck, A. T., Rush, A. J., Shaw, B. F., & Emery, G. (1979). Cognitive therapy of depression. Guilford Press.',
  martell: 'Martell, C. R., Dimidjian, S., & Herman-Dunn, R. (2010). Behavioral activation for depression: A clinician\'s guide. Guilford Press.',
  phq: 'Kroenke, K., Spitzer, R. L., & Williams, J. B. W. (2001). The PHQ-9: Validity of a brief depression severity measure. Journal of General Internal Medicine, 16(9), 606–613.',
  gad: 'Spitzer, R. L., Kroenke, K., Williams, J. B. W., & Löwe, B. (2006). A brief measure for assessing generalized anxiety disorder: The GAD-7. Archives of Internal Medicine, 166(10), 1092–1097.',
  clark: 'Clark, D. M. (1986). A cognitive approach to panic. Behaviour Research and Therapy, 24(4), 461–470.',
  craske: 'Craske, M. G., & Barlow, D. H. (2006). Mastery of your anxiety and panic: Therapist guide (4th ed.). Oxford University Press.',
  foa: 'Foa, E. B., Yadin, E., & Lichner, T. K. (2012). Exposure and response (ritual) prevention for obsessive-compulsive disorder: Therapist guide (2nd ed.). Oxford University Press.',
  bowlby: 'Bowlby, J. (1969). Attachment and loss: Vol. 1. Attachment. Basic Books.',
  ainsworth: 'Ainsworth, M. D. S., Blehar, M. C., Waters, E., & Wall, S. (1978). Patterns of attachment: A psychological study of the strange situation. Erlbaum.',
  hazan: 'Hazan, C., & Shaver, P. (1987). Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52(3), 511–524.',
  tronick: 'Tronick, E., Als, H., Adamson, L., Wise, S., & Brazelton, T. B. (1978). The infant\'s response to entrapment between contradictory messages in face-to-face interaction. Journal of the American Academy of Child Psychiatry, 17(1), 1–13.',
  felitti: 'Felitti, V. J., Anda, R. F., Nordenberg, D., Williamson, D. F., Spitz, A. M., Edwards, V., Koss, M. P., & Marks, J. S. (1998). Relationship of childhood abuse and household dysfunction to many of the leading causes of death in adults: The Adverse Childhood Experiences (ACE) Study. American Journal of Preventive Medicine, 14(4), 245–258.',
  young: 'Young, J. E., Klosko, J. S., & Weishaar, M. E. (2003). Schema therapy: A practitioner\'s guide. Guilford Press.',
  bourbeau: 'Bourbeau, L. (2000). Les 5 blessures qui empêchent d\'être soi-même. Éditions E.T.C. — يُستعمل هنا كلغة وصفية فقط، والإطار العلمي هو نظرية التعلّق والمخططات وCBT/ACT.',
  hayes: 'Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). Acceptance and commitment therapy: The process and practice of mindful change (2nd ed.). Guilford Press.',
  shapiro: 'Shapiro, F. (2018). Eye movement desensitization and reprocessing (EMDR) therapy: Basic principles, protocols, and procedures (3rd ed.). Guilford Press.',
  mi: 'Miller, W. R., & Rollnick, S. (2013). Motivational interviewing: Helping people change (3rd ed.). Guilford Press.',
  marlatt: 'Marlatt, G. A., & Gordon, J. R. (Eds.). (1985). Relapse prevention: Maintenance strategies in the treatment of addictive behaviors. Guilford Press.',
  mbrp: 'Bowen, S., Chawla, N., & Marlatt, G. A. (2011). Mindfulness-based relapse prevention for addictive behaviors: A clinician\'s guide. Guilford Press.',
  csbd: 'Kraus, S. W., Krueger, R. B., Briken, P., First, M. B., Stein, D. J., Kaplan, M. S., Voon, V., Abdo, C. H. N., Grant, J. E., Atalla, E., & Reed, G. M. (2018). Compulsive sexual behaviour disorder in the ICD-11. World Psychiatry, 17(1), 109–110.',
  mhfa: 'Kitchener, B. A., & Jorm, A. F. (2002). Mental health first aid training for the public: Evaluation of effects on knowledge, attitudes and helping behavior. BMC Psychiatry, 2, 10.',
  rosenberg: 'Rosenberg, M. (1965). Society and the adolescent self-image. Princeton University Press.',
  neff: 'Neff, K. D. (2003). Self-compassion: An alternative conceptualization of a healthy attitude toward oneself. Self and Identity, 2(2), 85–101.',
  malchiodi: 'Malchiodi, C. A. (Ed.). (2012). Handbook of art therapy (2nd ed.). Guilford Press.',
  curry: 'Curry, N. A., & Kasser, T. (2005). Can coloring mandalas reduce anxiety? Art Therapy, 22(2), 81–85.',
  emmons: 'Emmons, R. A., & McCullough, M. E. (2003). Counting blessings versus burdens: An experimental investigation of gratitude and subjective well-being in daily life. Journal of Personality and Social Psychology, 84(2), 377–389.',
  diamond: 'Diamond, A. (2013). Executive functions. Annual Review of Psychology, 64, 135–168.',
  doran: 'Doran, G. T. (1981). There\'s a S.M.A.R.T. way to write management\'s goals and objectives. Management Review, 70(11), 35–36.',
  yalom: 'Yalom, I. D., & Leszcz, M. (2005). The theory and practice of group psychotherapy (5th ed.). Basic Books.',
  kabat: 'Kabat-Zinn, J. (1990). Full catastrophe living: Using the wisdom of your body and mind to face stress, pain, and illness. Delacorte.',
  gross: 'Gross, J. J. (1998). The emerging field of emotion regulation: An integrative review. Review of General Psychology, 2(3), 271–299.',
  debono: 'de Bono, E. (1985). Six thinking hats. Little, Brown and Company.',
  diener: 'Diener, E., Emmons, R. A., Larsen, R. J., & Griffin, S. (1985). The Satisfaction With Life Scale. Journal of Personality Assessment, 49(1), 71–75.',
  sheldon: 'Sheldon, K. M., & Niemiec, C. P. (2006). It\'s not just the amount that counts: Balanced need satisfaction also affects well-being. Journal of Personality and Social Psychology, 91(2), 331–341.',
  jacobson: 'Jacobson, E. (1938). Progressive relaxation (2nd ed.). University of Chicago Press.',
  bernstein: 'Bernstein, D. A., & Borkovec, T. D. (1973). Progressive relaxation training: A manual for the helping professions. Research Press.',
  schultz: 'Schultz, J. H., & Luthe, W. (1969). Autogenic therapy: Vol. 1. Autogenic methods. Grune & Stratton.',
  manzoni: 'Manzoni, G. M., Pagnini, F., Castelnuovo, G., & Molinari, E. (2008). Relaxation training for anxiety: A ten-years systematic review with meta-analysis. BMC Psychiatry, 8, 41.',
  lehrer: 'Lehrer, P. M., & Gevirtz, R. (2014). Heart rate variability biofeedback: How and why does it work? Frontiers in Psychology, 5, 756.',
  standards: 'American Educational Research Association, American Psychological Association, & National Council on Measurement in Education. (2014). Standards for educational and psychological testing. AERA.'
};
const M = [
  [/^(home|start)$/, ['dsm', 'icd', 'hofmann', 'ethics']],
  [/^(wounds|wound-)/, ['bowlby', 'ainsworth', 'tronick', 'felitti', 'young', 'bourbeau']],
  [/^t-attachment$/, ['bowlby', 'ainsworth', 'hazan']],
  [/^(t-addictions|pr|sub|recovery)$/, ['dsm', 'csbd', 'mi', 'marlatt', 'mbrp']],
  [/^t-depression$/, ['beck79', 'martell', 'phq', 'dsm']],
  [/^(t-anxiety|t-panic|anx)$/, ['clark', 'craske', 'gad', 'dsm']],
  [/^t-self-esteem$/, ['rosenberg', 'neff', 'jbeck']],
  [/^t-ocd$/, ['foa', 'dsm']],
  [/^firstaid$/, ['mhfa', 'ethics']],
  [/^consent$/, ['ethics']],
  [/^(topics|shelf|events)$/, ['dsm', 'icd', 'hofmann', 'bowlby', 'mhfa']],
  [/^(cbt|lab|tools|worksheets|breathe)$/, ['jbeck', 'hofmann', 'beck79']],
  [/^act$/, ['hayes']],
  [/^schema$/, ['young']],
  [/^emdr$/, ['shapiro']],
  [/^art$/, ['malchiodi', 'curry', 'emmons', 'young', 'debono', 'diener', 'sheldon', 'hayes']],
  [/^(groups|collab)$/, ['yalom']],
  [/^mind-body$/, ['kabat', 'gross']],
  [/^ba$/, ['martell', 'beck79', 'phq', 'dsm']],
  [/^relax$/, ['jacobson', 'bernstein', 'schultz', 'manzoni', 'lehrer']],
  [/^(waiting|games)$/, ['diamond']],
  [/^(plan-builder|me|smarter)$/, ['doran', 'jbeck']],
  [/^(library|scale-|test-|mmpi|open-data)/, ['standards', 'dsm']]
];
const pick = h => { for (const [re, k] of M) if (re.test(h)) return k; return ['dsm', 'hofmann', 'jbeck', 'ethics']; };
const block = h => `<section class="band refs" aria-label="المصادر والمراجع العلمية"><div class="wrap"><details class="card" open><summary><b>📚 المصادر والمراجع العلمية المعتمدة</b><span class="small muted"> (${pick(h).length})</span></summary>
  <ol dir="ltr">${pick(h).map(k => `<li>${esc(R[k])}</li>`).join('')}</ol>
  <p class="small muted" style="margin:6px 0 0">المحتوى مُعاد صياغته بتصرّف وبلغة مبسّطة اعتماداً على هذه المراجع، وهو تثقيفي لا يغني عن التقييم المختص.</p></details></div></section>`;
T.REFS = R;
const main = document.getElementById('main');
if (main) new MutationObserver(() => { if (main.querySelector('.refs')) return; const h = (location.hash || '#home').slice(1) || 'home'; if (/^plan-/.test(h) && h !== 'plan-builder') return; main.insertAdjacentHTML('beforeend', block(h)); }).observe(main, { childList: true });
}

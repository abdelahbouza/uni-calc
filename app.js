/* ===================================================
   حساب معدلات الطلبة الجامعيين — v2
   =================================================== */

const ADMIN_PASSWORD = 'bouza2025';

let lang = 'ar';
let theme = 'dark';
let currentProgram = '';
let subjects = [];
let rowId = 0;
let userInfo = { name: '', reg_num: '', university: '' };
let adminAuthed = false;

/* ============ i18n ============ */
const T = {
  ar: {
    logo_title:'حساب المعدلات', logo_sub:'الجامعي الجزائري 2025/2026',
    hero_badge:'الجمهورية الجزائرية — 2025/2026',
    hero_t1:'احسب معدلك', hero_t2:' بدقة وسهولة',
    hero_desc:'اختر تخصصك، أدخل نقاطك، واحصل على معدلك الوزني فوراً مع تفاصيل كل مادة',
    formula_lbl:'معادلة الحساب:',
    prog_lbl:'اختر تخصصك:',
    prog_placeholder:'— اختر التخصص والسداسي —',
    btn_start:'ابدأ الحساب', lbl_choose:'اختر تخصصك',
    step1_t:'اختر التخصص', step1_d:'اختر من أكثر من 12 تخصصاً جامعياً جزائرياً معتمداً مع مواد مُعبأة مسبقاً',
    step2_t:'أدخل نقاطك', step2_d:'نسب الاختبار والأعمال الموجهة مُعبأة أوتوماتيكياً ويمكن تعديلها. أضف TP اختيارياً',
    step3_t:'احصل على النتيجة', step3_d:'معدل وزني فوري مع تقدير وتوصية وتفاصيل كل مادة',
    lbl_user:'معلوماتك', opt:'اختياري',
    userinfo_desc:'أدخل اسمك ورقم تسجيلك — هذا اختياري تماماً. ستُحفظ نتيجتك مع هذه المعلومات.',
    lbl_name:'الاسم الكامل', lbl_regnum:'رقم التسجيل', lbl_univ:'الجامعة',
    btn_skip:'تخطي →', btn_skip2:'تخطي', btn_confirm:'متابعة',
    lbl_subjects:'المواد الدراسية',
    btn_change_prog:'تغيير التخصص', btn_add:'إضافة مادة', btn_clear:'مسح الكل',
    th_name:'المادة', th_coeff:'معامل', th_cr:'رصيد', th_exam:'اختبار', th_td:'أعمال موجهة', th_tp:'TP', th_note:'النقطة', th_del:'حذف',
    btn_calc:'احسب المعدل', calc_hint:'اضغط لحساب معدلك الوزني الفوري',
    lbl_cr:'رصيد محصّل', lbl_tcr:'إجمالي الرصيد', lbl_pass:'ناجح', lbl_fail:'راسب',
    lbl_pct:'نسبة الإنجاز', lbl_detail:'تفصيل النتائج',
    bk_h:['المادة','اختبار','أ. موجهة','TP','النقطة','معامل','رصيد','الحالة'],
    btn_copy:'نسخ النتائج', btn_print:'طباعة', btn_back:'تعديل',
    footer:'حساب معدلات الطلبة الجامعيين · الجمهورية الجزائرية · 2025/2026',
    err_no_sub:'أضف مادة واحدة على الأقل',
    err_fill:'تحقق من الحقول المُعلَّمة بالأحمر',
    err_prog:'اختر تخصصاً أولاً',
    copied:'✓ تم نسخ النتائج',
    app:{ excellent:'🏆 ممتاز', great:'⭐ جيد جداً', good:'👍 جيد', average:'📘 مقبول', weak:'⚠️ ضعيف', fail:'❌ راسب' },
    advice:{ excellent:'أداء استثنائي! أنت في القمة — واصل هذا التميز.', great:'نتيجة ممتازة جداً — ثابر ولا تتوقف.', good:'نتيجة جيدة! مجهود إضافي يوصلك للامتياز.', average:'نتيجة مقبولة. حدد نقاط ضعفك وركّز على تحسينها.', weak:'النتيجة دون المطلوب. راجع أسلوب دراستك.', fail:'لا تيأس — راجع دروسك وابدأ من جديد بعزم.' },
    status_great:'ممتاز', status_good:'جيد', status_pass:'ناجح', status_fail:'راسب',
    name_chip:'الاسم:', reg_chip:'رقم التسجيل:', univ_chip:'الجامعة:', prog_chip:'التخصص:',
    tp_add:'+ TP', tp_rm:'− TP', sub_placeholder:'اسم المادة...',
    visitors:'زائر',
    admin_pw_wrong:'كلمة السر خاطئة',
    db_not_conf:'قاعدة البيانات غير مضبوطة بعد — الموقع يعمل بدون حفظ',
    saved:'✓ تم حفظ النتيجة',
  },
  en: {
    logo_title:'GPA Calculator', logo_sub:'Algerian University 2025/2026',
    hero_badge:'Algeria — 2025/2026',
    hero_t1:'Calculate Your GPA', hero_t2:' Precisely',
    hero_desc:'Choose your program, enter your grades, and get your weighted GPA instantly',
    formula_lbl:'Formula:',
    prog_lbl:'Choose your program:',
    prog_placeholder:'— Select program & semester —',
    btn_start:'Start Calculating', lbl_choose:'Choose Your Program',
    step1_t:'Select Program', step1_d:'Choose from 12+ Algerian university programs with pre-filled subjects',
    step2_t:'Enter Grades', step2_d:'Exam and TD percentages are pre-filled and editable. Add TP optionally',
    step3_t:'Get Your Result', step3_d:'Instant weighted GPA with appreciation, advice, and subject breakdown',
    lbl_user:'Your Info', opt:'Optional',
    userinfo_desc:'Enter your name and registration number — completely optional. Your result will be saved.',
    lbl_name:'Full Name', lbl_regnum:'Registration Number', lbl_univ:'University',
    btn_skip:'Skip →', btn_skip2:'Skip', btn_confirm:'Continue',
    lbl_subjects:'Subjects',
    btn_change_prog:'Change Program', btn_add:'Add Subject', btn_clear:'Clear All',
    th_name:'Subject', th_coeff:'Coeff', th_cr:'Credits', th_exam:'Exam', th_td:'TD/Continu', th_tp:'TP', th_note:'Grade', th_del:'Del',
    btn_calc:'Calculate GPA', calc_hint:'Press to compute your weighted GPA instantly',
    lbl_cr:'Earned Credits', lbl_tcr:'Total Credits', lbl_pass:'Passed', lbl_fail:'Failed',
    lbl_pct:'Completion Rate', lbl_detail:'Detailed Results',
    bk_h:['Subject','Exam','TD','TP','Grade','Coeff','Credits','Status'],
    btn_copy:'Copy Results', btn_print:'Print', btn_back:'Edit',
    footer:'University GPA Calculator · Algeria · 2025/2026',
    err_no_sub:'Add at least one subject',
    err_fill:'Fix highlighted fields',
    err_prog:'Select a program first',
    copied:'✓ Results copied',
    app:{ excellent:'🏆 Excellent', great:'⭐ Very Good', good:'👍 Good', average:'📘 Average', weak:'⚠️ Weak', fail:'❌ Failed' },
    advice:{ excellent:'Outstanding! You\'re at the top.', great:'Very strong result! Stay consistent.', good:'Good result! A bit more effort to reach excellence.', average:'Acceptable result. Focus on weak subjects.', weak:'Below expectations. Reconsider your study strategy.', fail:'Don\'t give up — restart with determination.' },
    status_great:'Excellent', status_good:'Good', status_pass:'Pass', status_fail:'Fail',
    name_chip:'Name:', reg_chip:'Reg #:', univ_chip:'University:', prog_chip:'Program:',
    tp_add:'+ TP', tp_rm:'− TP', sub_placeholder:'Subject name...',
    visitors:'visitors',
    admin_pw_wrong:'Wrong password',
    db_not_conf:'Database not configured — running without saving',
    saved:'✓ Result saved',
  }
};

function t(key) { return T[lang][key] ?? key; }

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  // theme
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  theme = prefersDark ? 'dark' : 'light';
  applyTheme();

  // build program selector
  buildProgramSelect();

  // visitor count
  loadVisitorCount();
  incrementVisitor();

  // DB runs silently without Supabase — no toast needed
});

/* ============ THEME ============ */
function toggleTheme() {
  theme = theme === 'dark' ? 'light' : 'dark';
  applyTheme();
}
function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('theme-icon');
  if (!icon) return;
  icon.innerHTML = theme === 'dark'
    ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
    : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
}

/* ============ LANGUAGE ============ */
function toggleLang() {
  lang = lang === 'ar' ? 'en' : 'ar';
  applyLang();
}
function applyLang() {
  const isAr = lang === 'ar';
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');
  document.body.classList.toggle('ltr', !isAr);
  document.getElementById('lang-btn').textContent = isAr ? 'EN' : 'عر';

  // update all static text
  const ids = ['logo-title','logo-sub','hero-badge-txt','hero-t1','hero-t2','hero-desc',
    'formula-lbl','prog-lbl','prog-placeholder','btn-start-txt','lbl-choose-prog',
    'step1-t','step1-d','step2-t','step2-d','step3-t','step3-d',
    'lbl-user-info','opt-tag','userinfo-desc','lbl-name','lbl-regnum','lbl-univ',
    'btn-skip','btn-skip2','btn-confirm-txt',
    'lbl-subjects','btn-change-prog','btn-add-sub','btn-add2-txt','btn-clear-txt',
    'th-name','th-coeff','th-cr','th-exam','th-td','th-tp','th-note','th-del',
    'btn-calc-txt','calc-hint',
    'lbl-cr','lbl-tcr','lbl-pass','lbl-fail','lbl-pct','lbl-detail',
    'btn-copy','btn-print','btn-back','footer-txt','visitors-lbl'];

  const map = {
    'logo-title':t('logo_title'),'logo-sub':t('logo_sub'),
    'hero-badge-txt':t('hero_badge'),'hero-t1':t('hero_t1'),'hero-t2':t('hero_t2'),
    'hero-desc':t('hero_desc'),'formula-lbl':t('formula_lbl'),
    'prog-lbl':t('prog_lbl'),
    'btn-start-txt':t('btn_start'),'lbl-choose-prog':t('lbl_choose'),
    'step1-t':t('step1_t'),'step1-d':t('step1_d'),
    'step2-t':t('step2_t'),'step2-d':t('step2_d'),
    'step3-t':t('step3_t'),'step3-d':t('step3_d'),
    'opt-tag':t('opt'),'userinfo-desc':t('userinfo_desc'),
    'lbl-name':t('lbl_name'),'lbl-regnum':t('lbl_regnum'),'lbl-univ':t('lbl_univ'),
    'btn-skip':t('btn_skip'),'btn-skip2':t('btn_skip2'),'btn-confirm-txt':t('btn_confirm'),
    'lbl-subjects':t('lbl_subjects'),
    'btn-change-prog':t('btn_change_prog'),'btn-add-sub':t('btn_add'),
    'btn-add2-txt':t('btn_add'),'btn-clear-txt':t('btn_clear'),
    'th-name':t('th_name'),'th-coeff':t('th_coeff'),'th-cr':t('th_cr'),
    'th-exam':t('th_exam'),'th-td':t('th_td'),'th-tp':t('th_tp'),
    'th-note':t('th_note'),'th-del':t('th_del'),
    'btn-calc-txt':t('btn_calc'),'calc-hint':t('calc_hint'),
    'lbl-cr':t('lbl_cr'),'lbl-tcr':t('lbl_tcr'),'lbl-pass':t('lbl_pass'),'lbl-fail':t('lbl_fail'),
    'lbl-pct':t('lbl_pct'),'lbl-detail':t('lbl_detail'),
    'btn-copy':t('btn_copy'),'btn-print':t('btn_print'),'btn-back':t('btn_back'),
    'footer-txt':t('footer'),
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });

  // bk table headers
  const bkH = t('bk_h');
  ['bk-h1','bk-h2','bk-h3','bk-h4','bk-h5','bk-h6','bk-h7','bk-h8'].forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) el.textContent = bkH[i];
  });

  // lbl-user-info has optional tag inside
  const liEl = document.getElementById('lbl-user-info');
  if (liEl) liEl.innerHTML = `${t('lbl_user')} <span class="optional-tag">${t('opt')}</span>`;

  // update tp buttons in table
  document.querySelectorAll('.tp-btn').forEach(btn => {
    const id = +btn.dataset.id;
    const s = subjects.find(s => s.id === id);
    if (s) btn.textContent = s.hasTP ? t('tp_rm') : t('tp_add');
  });

  // update placeholders
  document.querySelectorAll('.cell-name-inp').forEach(inp => {
    inp.placeholder = t('sub_placeholder');
  });
}

/* ============ SCREENS ============ */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(`screen-${id}`) || document.getElementById(id);
  if (el) { el.classList.add('active'); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}

/* ============ PROGRAM SELECT ============ */
function buildProgramSelect() {
  const sel = document.getElementById('program-select');
  sel.innerHTML = `<option value="">${t('prog_placeholder')}</option>`;
  PROGRAM_GROUPS.forEach(grp => {
    const og = document.createElement('optgroup');
    og.label = grp.group;
    grp.keys.forEach(k => {
      const p = PROGRAMS[k];
      if (!p) return;
      const opt = document.createElement('option');
      opt.value = k;
      opt.textContent = p.label;
      og.appendChild(opt);
    });
    sel.appendChild(og);
  });
}

function onProgramChange(key) {
  currentProgram = key;
}

function goToCalc() {
  if (!currentProgram) { showToast(t('err_prog')); return; }
  showScreen('screen-userinfo');
}

function skipUserInfo() {
  userInfo = { name: '', reg_num: '', university: '' };
  loadProgram(currentProgram);
  showScreen('screen-calc');
}

function confirmUserInfo() {
  userInfo.name = document.getElementById('inp-name').value.trim();
  userInfo.reg_num = document.getElementById('inp-regnum').value.trim();
  userInfo.university = document.getElementById('inp-univ').value.trim();
  loadProgram(currentProgram);
  showScreen('screen-calc');
}

/* ============ PROGRAM LOADER ============ */
function loadProgram(key) {
  const prog = PROGRAMS[key];
  if (!prog) return;
  subjects = [];
  rowId = 0;
  document.getElementById('sub-body').innerHTML = '';
  document.getElementById('result-panel').style.display = 'none';

  prog.subjects.forEach(s => addSubject(s));
  updateUI();
}

/* ============ SUBJECTS ============ */
function addSubject(preset = null) {
  const id = ++rowId;
  const s = {
    id,
    name:    preset?.name    ?? '',
    coeff:   preset?.coeff   ?? 1,
    credits: preset?.credits ?? 1,
    ue:      preset?.ue      ?? 'f',
    hasTP:   preset?.hasTP   ?? false,
    examPct: preset?.exam    ?? 60,
    tdPct:   preset?.continu ?? 40,
    exam: '', td: '', tp: ''
  };
  subjects.push(s);
  renderRow(s);
  updateUI();
  if (!preset) {
    setTimeout(() => document.querySelector(`[data-row="${id}"] .cell-name-inp`)?.focus(), 50);
  }
}

function renderRow(s) {
  const tbody = document.getElementById('sub-body');
  const ueColors = { f: 'var(--pr)', m: 'var(--vi)', t: 'var(--bl)', d: 'var(--cy)' };
  const c = ueColors[s.ue] || 'var(--pr)';

  const tr = document.createElement('tr');
  tr.dataset.row = s.id;
  tr.innerHTML = `
    <td style="min-width:130px">
      <div style="display:flex;align-items:center;gap:var(--sp2)">
        <span style="width:3px;height:32px;border-radius:99px;background:${c};flex-shrink:0"></span>
        <input type="text" class="cell-name-inp" placeholder="${t('sub_placeholder')}"
          value="${esc(s.name)}" maxlength="80"
          oninput="setSField(${s.id},'name',this.value)"
          aria-label="Subject name"/>
      </div>
    </td>
    <td><input type="number" class="num-inp" min="1" max="10" step="1"
      value="${s.coeff}" oninput="setSField(${s.id},'coeff',this.value);liveCalc(${s.id})"/></td>
    <td><input type="number" class="num-inp" min="1" max="20" step="1"
      value="${s.credits}" oninput="setSField(${s.id},'credits',this.value)"/></td>
    <td>
      <div style="display:flex;flex-direction:column;gap:2px;align-items:center">
        <input type="number" class="num-inp exam-c" min="0" max="20" step="0.01"
          value="${s.exam}" placeholder="—"
          oninput="setSField(${s.id},'exam',this.value);liveCalc(${s.id})"
          aria-label="Exam grade"/>
        <div class="pct-grp">
          <input type="number" class="pct-inp" min="1" max="100" step="1"
            value="${s.examPct}" title="نسبة الاختبار %"
            oninput="setSField(${s.id},'examPct',this.value);liveCalc(${s.id})"/>%
        </div>
      </div>
    </td>
    <td>
      <div style="display:flex;flex-direction:column;gap:2px;align-items:center">
        <input type="number" class="num-inp td-c" min="0" max="20" step="0.01"
          value="${s.td}" placeholder="—"
          oninput="setSField(${s.id},'td',this.value);liveCalc(${s.id})"
          aria-label="TD grade"/>
        <div class="pct-grp">
          <input type="number" class="pct-inp" min="1" max="100" step="1"
            value="${s.tdPct}" title="نسبة الأعمال الموجهة %"
            oninput="setSField(${s.id},'tdPct',this.value);liveCalc(${s.id})"/>%
        </div>
      </div>
    </td>
    <td>
      <div style="display:flex;flex-direction:column;gap:var(--sp1);align-items:center">
        <button class="tp-btn${s.hasTP ? ' on' : ''}" data-id="${s.id}" onclick="toggleTP(${s.id})">
          ${s.hasTP ? t('tp_rm') : t('tp_add')}
        </button>
        ${s.hasTP ? `<input type="number" class="num-inp tp-c" min="0" max="20" step="0.01"
          id="tp-inp-${s.id}" value="${s.tp}" placeholder="—"
          oninput="setSField(${s.id},'tp',this.value);liveCalc(${s.id})" aria-label="TP grade"/>` : ''}
      </div>
    </td>
    <td class="note-preview" id="note-prev-${s.id}">—</td>
    <td>
      <button class="del-btn" onclick="delSubject(${s.id})" aria-label="Delete">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
    </td>`;
  tbody.appendChild(tr);
  if (s.name) liveCalc(s.id);
}

function setSField(id, field, val) {
  const s = subjects.find(s => s.id === id);
  if (!s) return;
  s[field] = (field === 'name') ? val : (val === '' ? '' : parseFloat(val));
  // auto-balance pct
  if (field === 'examPct') {
    const ep = parseFloat(val);
    if (!isNaN(ep)) { s.tdPct = 100 - ep; const row = document.querySelector(`[data-row="${id}"]`); const pcts = row?.querySelectorAll('.pct-inp'); if (pcts && pcts[1]) pcts[1].value = s.tdPct; }
  }
  if (field === 'tdPct') {
    const tp = parseFloat(val);
    if (!isNaN(tp)) { s.examPct = 100 - tp; const row = document.querySelector(`[data-row="${id}"]`); const pcts = row?.querySelectorAll('.pct-inp'); if (pcts && pcts[0]) pcts[0].value = s.examPct; }
  }
}

function delSubject(id) {
  const row = document.querySelector(`[data-row="${id}"]`);
  if (row) {
    row.style.cssText += 'opacity:0;transform:translateX(16px);transition:opacity .2s,transform .2s';
    setTimeout(() => { row.remove(); subjects = subjects.filter(s => s.id !== id); updateUI(); hideResult(); }, 200);
  }
}

function clearAll() {
  document.getElementById('sub-body').innerHTML = '';
  subjects = [];
  rowId = 0;
  updateUI();
  hideResult();
}

function toggleTP(id) {
  const s = subjects.find(s => s.id === id);
  if (!s) return;
  s.hasTP = !s.hasTP;
  if (!s.hasTP) s.tp = '';
  const row = document.querySelector(`[data-row="${id}"]`);
  if (!row) return;
  const btn = row.querySelector('.tp-btn');
  if (btn) { btn.classList.toggle('on', s.hasTP); btn.textContent = s.hasTP ? t('tp_rm') : t('tp_add'); }
  // toggle TP input
  const tpCell = btn?.closest('td');
  if (tpCell) {
    let inp = tpCell.querySelector('.tp-inp');
    if (s.hasTP && !inp) {
      inp = document.createElement('input');
      inp.type='number'; inp.className='num-inp tp-c'; inp.min='0'; inp.max='20'; inp.step='0.01';
      inp.id=`tp-inp-${id}`; inp.placeholder='—'; inp.setAttribute('aria-label','TP grade');
      inp.oninput = () => { setSField(id,'tp',inp.value); liveCalc(id); };
      tpCell.appendChild(inp);
    } else if (!s.hasTP && inp) { inp.remove(); }
  }
  liveCalc(id);
  hideResult();
}

function updateUI() {
  const c = subjects.length;
  document.getElementById('cnt-badge').textContent = c;
}

/* ============ LIVE CALC ============ */
function calcNote(s) {
  const exam = parseFloat(s.exam);
  const td   = parseFloat(s.td);
  const tp   = s.hasTP && s.tp !== '' ? parseFloat(s.tp) : null;
  if (isNaN(exam) && isNaN(td)) return null;
  const ep = Math.min(100, Math.max(0, parseFloat(s.examPct) || 60)) / 100;
  const tdp = 1 - ep;
  let continu = isNaN(td) ? 0 : td;
  if (tp !== null && !isNaN(tp)) continu = (continu + tp) / 2;
  const e = isNaN(exam) ? 0 : exam;
  return e * ep + continu * tdp;
}

function liveCalc(id) {
  const s = subjects.find(s => s.id === id);
  const el = document.getElementById(`note-prev-${id}`);
  if (!s || !el) return;
  const note = calcNote(s);
  if (note === null) { el.textContent = '—'; el.style.color = ''; return; }
  el.textContent = note.toFixed(2);
  el.style.color = noteColor(note);
}

function noteColor(n) {
  if (n >= 16) return 'var(--vi)';
  if (n >= 14) return 'var(--gr)';
  if (n >= 10) return 'var(--bl)';
  return 'var(--rd)';
}

/* ============ CALCULATE ============ */
function calculate() {
  if (subjects.length === 0) { showToast(t('err_no_sub')); return; }

  let hasErr = false, totalW = 0, totalCoeff = 0, totalCr = 0, earnedCr = 0, passed = 0, failed = 0;
  const rows = [];

  subjects.forEach(s => {
    const row = document.querySelector(`[data-row="${s.id}"]`);
    row?.querySelectorAll('.err').forEach(el => el.classList.remove('err'));

    const exam = parseFloat(s.exam), td = parseFloat(s.td);
    const coeff = parseFloat(s.coeff), cr = parseFloat(s.credits);
    let rowErr = false;

    if (!s.name.trim()) { row?.querySelector('.cell-name-inp')?.classList.add('err'); rowErr = true; }
    if (isNaN(exam) && isNaN(td)) { row?.querySelectorAll('.exam-c,.td-c').forEach(i => i.classList.add('err')); rowErr = true; }
    if (isNaN(coeff) || coeff <= 0) rowErr = true;
    if (isNaN(cr) || cr <= 0) rowErr = true;
    if (rowErr) { hasErr = true; return; }

    const note = calcNote(s);
    if (note === null) { hasErr = true; return; }

    totalW += note * coeff; totalCoeff += coeff; totalCr += cr;
    note >= 10 ? (earnedCr += cr, passed++) : failed++;

    rows.push({ name: s.name, exam: isNaN(exam)?'—':exam.toFixed(2), td: isNaN(td)?'—':td.toFixed(2),
      tp: s.hasTP && s.tp !== '' ? parseFloat(s.tp).toFixed(2) : '—',
      note: note.toFixed(2), noteVal: note, coeff, cr });
  });

  if (hasErr) { showToast(t('err_fill')); return; }
  if (rows.length === 0) { showToast(t('err_fill')); return; }

  const gpa = totalW / totalCoeff;
  showResult(gpa, totalCr, earnedCr, passed, failed, rows);

  // save to DB
  const progLabel = PROGRAMS[currentProgram]?.label ?? currentProgram;
  const { appClass, advKey } = getApp(gpa);
  saveResult({ name: userInfo.name, reg_num: userInfo.reg_num, university: userInfo.university,
    program: progLabel, gpa: gpa.toFixed(2), appreciation: t('app')[advKey],
    details_json: JSON.stringify(rows) }).then(() => { if (DB_CONFIGURED) showToast(t('saved')); });
}

/* ============ SHOW RESULT ============ */
function showResult(gpa, totalCr, earnedCr, passed, failed, rows) {
  const panel = document.getElementById('result-panel');
  panel.style.display = 'block';
  panel.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // ring
  setTimeout(() => {
    const circ = 326.726, off = circ - Math.min(gpa / 20, 1) * circ;
    const c = document.getElementById('ring-circle');
    if (c) c.style.strokeDashoffset = off;
  }, 100);

  animNum('ring-val', gpa);
  document.getElementById('st-cr').textContent = earnedCr;
  document.getElementById('st-tcr').textContent = totalCr;
  document.getElementById('st-pass').textContent = passed;
  document.getElementById('st-fail').textContent = failed;

  const pct = (gpa / 20 * 100).toFixed(1);
  setTimeout(() => {
    const mf = document.getElementById('meter-fill');
    if (mf) mf.style.width = `${Math.min(gpa / 20 * 100, 100)}%`;
    document.getElementById('meter-pct-val').textContent = `${pct}%`;
  }, 150);

  const { appClass, advKey, label } = getApp(gpa);
  document.getElementById('result-app').textContent = label;
  document.getElementById('result-app').className = `result-app ${appClass}`;
  document.getElementById('advice-box').textContent = t('advice')[advKey];

  // user strip
  const strip = document.getElementById('result-user-strip');
  const hasUser = userInfo.name || userInfo.reg_num || userInfo.university;
  if (hasUser) {
    strip.style.display = '';
    let html = '';
    if (userInfo.name) html += `<span class="user-chip">${t('name_chip')} <span>${esc(userInfo.name)}</span></span>`;
    if (userInfo.reg_num) html += `<span class="user-chip">${t('reg_chip')} <span>${esc(userInfo.reg_num)}</span></span>`;
    if (userInfo.university) html += `<span class="user-chip">${t('univ_chip')} <span>${esc(userInfo.university)}</span></span>`;
    const prog = PROGRAMS[currentProgram]?.label;
    if (prog) html += `<span class="user-chip">${t('prog_chip')} <span>${esc(prog)}</span></span>`;
    strip.innerHTML = html;
  } else { strip.style.display = 'none'; }

  // breakdown table
  const tbody = document.getElementById('bk-body');
  tbody.innerHTML = '';
  rows.forEach(r => {
    const { appClass: ac } = getApp(r.noteVal);
    const stCls = r.noteVal >= 16 ? 'sex' : r.noteVal >= 14 ? 'sg' : r.noteVal >= 10 ? 'sp' : 'sf_';
    const stTxt = r.noteVal >= 16 ? t('status_great') : r.noteVal >= 14 ? t('status_good') : r.noteVal >= 10 ? t('status_pass') : t('status_fail');
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="sn">${esc(r.name)}</td>
      <td>${r.exam}</td><td>${r.td}</td><td>${r.tp}</td>
      <td style="${'font-weight:800;'+`color:${noteColor(r.noteVal)}`}">${r.note}</td>
      <td>${r.coeff}</td><td>${r.cr}</td>
      <td><span class="sbadge ${stCls}">${stTxt}</span></td>`;
    tbody.appendChild(tr);
  });
}

function hideResult() {
  const p = document.getElementById('result-panel');
  if (p) p.style.display = 'none';
}

/* ============ APPRECIATION ============ */
function getApp(note) {
  if (note >= 17) return { appClass:'app-excellent', advKey:'excellent', label: t('app').excellent };
  if (note >= 14) return { appClass:'app-great',     advKey:'great',     label: t('app').great     };
  if (note >= 12) return { appClass:'app-good',      advKey:'good',      label: t('app').good      };
  if (note >= 10) return { appClass:'app-average',   advKey:'average',   label: t('app').average   };
  if (note >= 7)  return { appClass:'app-weak',      advKey:'weak',      label: t('app').weak      };
  return                  { appClass:'app-fail',      advKey:'fail',      label: t('app').fail      };
}

/* ============ ANIMATE NUMBER ============ */
function animNum(elId, target) {
  const el = document.getElementById(elId);
  if (!el) return;
  const dur = 700, start = performance.now();
  function tick(now) {
    const t2 = Math.min((now - start) / dur, 1), e = 1 - Math.pow(1 - t2, 3);
    el.textContent = (e * target).toFixed(2);
    if (t2 < 1) requestAnimationFrame(tick); else el.textContent = target.toFixed(2);
  }
  requestAnimationFrame(tick);
}

/* ============ COPY RESULTS ============ */
function copyRes() {
  const gpa = document.getElementById('ring-val')?.textContent ?? '—';
  const rows = document.querySelectorAll('#bk-body tr');
  let txt = lang === 'ar' ? `📊 المعدل: ${gpa}/20\n\n` : `📊 GPA: ${gpa}/20\n\n`;
  rows.forEach(r => {
    const cells = r.querySelectorAll('td');
    if (cells.length >= 5) txt += `${cells[0].textContent.trim()}: ${cells[4].textContent.trim()}/20\n`;
  });
  navigator.clipboard.writeText(txt).then(() => showToast(t('copied'))).catch(() => {});
}

/* ============ VISITOR ============ */
async function loadVisitorCount() {
  const el = document.getElementById('visitor-count');
  if (!el) return;
  const count = await getVisitorCount();
  if (count !== null) el.textContent = `${count} ${t('visitors')}`;
  else el.closest('.visitor-badge')?.setAttribute('style', 'display:none');
}

/* ============ ADMIN ============ */
function checkAdmin() {
  const pw = document.getElementById('admin-pw-inp').value;
  if (pw === ADMIN_PASSWORD) {
    adminAuthed = true;
    document.getElementById('admin-pw-inp').value = '';
    showScreen('screen-admin');
    loadAdminData();
  } else {
    showToast(t('admin_pw_wrong'));
    document.getElementById('admin-pw-inp').value = '';
  }
}

function adminLogout() {
  adminAuthed = false;
  showScreen('screen-welcome');
}

async function loadAdminData() {
  if (!adminAuthed) return;
  const tbody = document.getElementById('admin-body');
  const stats = document.getElementById('admin-stats');
  tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:var(--sp8);color:var(--tx3)">جارٍ التحميل...</td></tr>';

  const [results, visTotal] = await Promise.all([fetchAllResults(), fetchVisitorTotal()]);

  if (!results || results.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:var(--sp8);color:var(--tx3)">لا توجد نتائج بعد</td></tr>';
    stats.innerHTML = `
      <div class="admin-stat"><div class="admin-stat-v">${Number(visTotal)}</div><div class="admin-stat-l">زائر</div></div>
      <div class="admin-stat"><div class="admin-stat-v">0</div><div class="admin-stat-l">نتيجة محفوظة</div></div>`;
    return;
  }

  const avgGpa = (results.reduce((a, r) => a + (r.gpa || 0), 0) / results.length).toFixed(2);
  const passCount = results.filter(r => r.gpa >= 10).length;

  stats.innerHTML = `
    <div class="admin-stat"><div class="admin-stat-v">${Number(visTotal)}</div><div class="admin-stat-l">زائر</div></div>
    <div class="admin-stat"><div class="admin-stat-v">${Number(results.length)}</div><div class="admin-stat-l">نتيجة محفوظة</div></div>
    <div class="admin-stat"><div class="admin-stat-v">${Number(avgGpa)}</div><div class="admin-stat-l">متوسط المعدل</div></div>
    <div class="admin-stat"><div class="admin-stat-v">${Number(passCount)}</div><div class="admin-stat-l">طالب ناجح</div></div>`;

  tbody.innerHTML = '';
  results.forEach((r, i) => {
    const nc = r.gpa >= 10 ? 'var(--gr)' : 'var(--rd)';
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${esc(r.student_name || '—')}</td>
      <td>${esc(r.reg_number || '—')}</td>
      <td>${esc(r.university || '—')}</td>
      <td style="max-width:160px;white-space:normal;font-size:var(--tx)">${esc(r.program || '—')}</td>
      <td style="font-weight:800;color:${nc}">${r.gpa ?? '—'}</td>
      <td style="font-size:var(--tx)">${esc(r.appreciation || '—')}</td>
      <td style="font-size:var(--tx);color:var(--tx2)">${r.created_at ? new Date(r.created_at).toLocaleDateString('fr-DZ') : '—'}</td>`;
    tbody.appendChild(tr);
  });
}

function exportCSV() {
  const rows = document.querySelectorAll('#admin-body tr');
  let csv = 'رقم,الاسم,رقم التسجيل,الجامعة,التخصص,المعدل,التقدير,التاريخ\n';
  rows.forEach(r => {
    const cells = [...r.querySelectorAll('td')].map(c => `"${c.textContent.replace(/"/g, '""')}"`);
    csv += cells.join(',') + '\n';
  });
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,\uFEFF' + encodeURIComponent(csv);
  a.download = 'معدلات_الطلاب.csv';
  a.click();
}

/* ============ TOAST ============ */
function showToast(msg, dur = 3000) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), dur);
}

/* ============ HELPERS ============ */
function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

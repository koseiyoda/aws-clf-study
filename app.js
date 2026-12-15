// =========================================================================
// AWS CLF-C02 Master - Offline PWA & LLM Output Grader Application Logic
// =========================================================================

const STORAGE_KEY = 'aws_clf_c02_master_pwa_v2';
const AI_CONFIG_KEY = 'aws_clf_c02_ai_config_v1';
const THEME_KEY = 'aws_clf_c02_theme';

function defaultProgress() {
  return {
    completedLessons: [],
    flashcards: {},
    questionStats: {},
    bookmarks: [],
    examHistory: [],
    outputHistory: {}, // { promptId: [{ date, answer, mode, score, verdict, summary, strengths, improvements, improvedAnswer, followUpQuestion, matched, missed }] }
    streakDays: 1,
    lastStudyDate: new Date().toISOString().slice(0, 10)
  };
}

function defaultAiConfig() {
  return {
    provider: 'gemini',
    model: 'gemini-4-hydrogen',
    apiKey: '',
    customUrl: ''
  };
}

let progress = loadProgress();
let aiConfig = loadAiConfig();

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const merged = Object.assign(defaultProgress(), JSON.parse(raw));
    const today = new Date().toISOString().slice(0, 10);
    if (merged.lastStudyDate !== today) {
      const diff = Math.round((new Date(today) - new Date(merged.lastStudyDate)) / 86400000);
      if (diff === 1) merged.streakDays = (merged.streakDays || 1) + 1;
      else if (diff > 1) merged.streakDays = 1;
      merged.lastStudyDate = today;
    }
    return merged;
  } catch (e) {
    return defaultProgress();
  }
}

function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (e) {}
  updateHeaderScore();
}

function loadAiConfig() {
  try {
    const raw = localStorage.getItem(AI_CONFIG_KEY);
    return raw ? Object.assign(defaultAiConfig(), JSON.parse(raw)) : defaultAiConfig();
  } catch (e) {
    return defaultAiConfig();
  }
}

function saveAiConfig() {
  try { localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(aiConfig)); } catch (e) {}
}

// Transient UI State
const ui = {
  tab: 'roadmap',
  // Lessons
  selectedLessonId: 'L1',
  mobileLessonDetail: false,
  sharedModelMode: 'ec2',
  miniQuizSelections: {},
  // Services
  serviceSubTab: 'catalog',
  serviceCategory: 'すべて',
  serviceQuery: '',
  // Flashcards
  fcDomain: 'all',
  fcFilter: 'all',
  fcIndex: 0,
  fcFlipped: false,
  fcDeck: [],
  // Drill
  drillMode: 'setup',
  drillDomain: 'all',
  drillFilter: 'all',
  drillCount: 10,
  drillQueue: [],
  drillIndex: 0,
  drillSelected: [],
  drillChecked: false,
  drillSessionResults: [],
  // Output Dojo (LLM / Offline Free-Form Grading)
  outputDomain: 'all',
  outputPromptId: 'O01',
  mobileOutputDetail: false,
  outputCustomMode: false,
  outputCustomTopic: '',
  outputDraft: '',
  outputShowHint: false,
  outputShowModel: false,
  outputGrading: false,
  outputError: '',
  outputToast: '',
  outputLastResult: null,
  outputListening: false,
  // Exam
  examState: 'lobby',
  examMode: 'half',
  examQuestions: [],
  examAnswers: {},
  examFlags: {},
  examIndex: 0,
  examRemainingSec: 0,
  examTimerId: null,
  examResult: null,
  examReviewFilter: 'all',
  examNavOpen: false
};

// =========================================================================
// HELPERS & ANALYTICS
// =========================================================================
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Renders a standard table on desktop (>=768px) and structured vertical cards on mobile (<768px),
 * eliminating cramped multi-column text wrapping on iPhone screens.
 */
function renderResponsiveTable(headers, rows, opts = {}) {
  const accentSecond = opts.accentSecond !== false;
  const whiteCard = !!opts.whiteCard;
  const cardCls = whiteCard ? 'm-row-card m-row-card-white' : 'm-row-card';

  const desktopHtml = `
    <div class="table-wrap desktop-table">
      <table>
        <thead>
          <tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rows.map(row => `
            <tr>${row.map((cell, ci) => {
              const cls = ci === 0 ? 'bold' : (ci === 1 && opts.desktopAccentSecond ? 'bold text-primary' : (ci === 2 && opts.desktopMutedThird ? 'muted' : ''));
              const style = ci === 0 && opts.desktopNoWrapFirst ? ' style="white-space:nowrap;"' : '';
              return `<td class="${cls}"${style}>${cell}</td>`;
            }).join('')}</tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  const mobileHtml = `
    <div class="m-table-cards">
      ${rows.map(row => {
        const title = row[0] || '';
        if (row.length === 4) {
          // 4-column table (e.g. Support plans): Title + compact meta pills for cols 2&3 + full description for col 4
          return `
            <div class="${cardCls}">
              <div class="m-row-title">${title}</div>
              <div class="m-row-meta">
                <span class="badge soft-primary">${headers[1]}：${row[1]}</span>
                <span class="badge soft-muted">${headers[2]}：${row[2]}</span>
              </div>
              <div class="m-row-field">
                <span class="m-row-label">${headers[3]}</span>
                <div class="m-row-value">${row[3]}</div>
              </div>
            </div>
          `;
        }
        if (row.length === 3) {
          return `
            <div class="${cardCls}">
              <div class="m-row-title">${title}</div>
              <div class="m-row-field">
                <span class="m-row-label">${headers[1]}</span>
                <div class="${accentSecond ? 'm-row-value-accent' : 'm-row-value'}">${row[1]}</div>
              </div>
              <div class="m-row-field">
                <span class="m-row-label">${headers[2]}</span>
                <div class="m-row-value">${row[2]}</div>
              </div>
            </div>
          `;
        }
        // 2-column or generic
        return `
          <div class="${cardCls}">
            <div class="m-row-title">${title}</div>
            ${row.slice(1).map((cell, idx) => `
              <div class="m-row-field">
                <span class="m-row-label">${headers[idx + 1] || ''}</span>
                <div class="m-row-value">${cell}</div>
              </div>
            `).join('')}
          </div>
        `;
      }).join('')}
    </div>
  `;

  return desktopHtml + mobileHtml;
}

function renderMobileSubnav() {
  if (ui.tab === 'lessons' || ui.tab === 'services') {
    const isLessons = ui.tab === 'lessons';
    const isCatalog = ui.tab === 'services' && ui.serviceSubTab === 'catalog';
    const isCompare = ui.tab === 'services' && ui.serviceSubTab === 'compare';
    return `
      <div class="mobile-subnav cols-3" role="tablist" aria-label="学習コンテンツ切替">
        <button type="button" onclick="switchTab('lessons')" class="${isLessons ? 'active' : ''}">教科書(12)</button>
        <button type="button" onclick="openServicesSub('catalog')" class="${isCatalog ? 'active' : ''}">図鑑(${SERVICES.length})</button>
        <button type="button" onclick="openServicesSub('compare')" class="${isCompare ? 'active' : ''}">激似比較</button>
      </div>
    `;
  }
  if (ui.tab === 'drill' || ui.tab === 'flashcards') {
    return `
      <div class="mobile-subnav cols-2" role="tablist" aria-label="演習モード切替">
        <button type="button" onclick="switchTab('drill')" class="${ui.tab === 'drill' ? 'active' : ''}">分野別ドリル(${QUESTIONS.length})</button>
        <button type="button" onclick="switchTab('flashcards')" class="${ui.tab === 'flashcards' ? 'active' : ''}">暗記カード(${FLASHCARDS.length})</button>
      </div>
    `;
  }
  return '';
}

function openServicesSub(sub) {
  ui.tab = 'services';
  ui.serviceSubTab = sub;
  render();
  window.scrollTo(0, 0);
}

function arraysEqualSorted(a, b) {
  if (a.length !== b.length) return false;
  const sa = [...a].sort((x, y) => x - y);
  const sb = [...b].sort((x, y) => x - y);
  return sa.every((v, i) => v === sb[i]);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getDomainBadge(domainId) {
  const d = DOMAINS.find(x => x.id === domainId);
  return d ? `<span class="badge soft-muted">${d.code} ${d.name}</span>` : '';
}

function getDomainStats(domainId) {
  const qs = QUESTIONS.filter(q => q.domain === domainId);
  let answered = 0, correct = 0, wrongActive = 0;
  qs.forEach(q => {
    const st = progress.questionStats[q.id];
    if (st && st.attempts > 0) {
      answered++;
      if (!st.lastWrong) correct++;
      else wrongActive++;
    }
  });
  const lessons = LESSONS.filter(l => l.domain === domainId);
  const lessonsDone = lessons.filter(l => progress.completedLessons.includes(l.id)).length;
  return {
    totalQ: qs.length,
    answered,
    correct,
    wrongActive,
    acc: answered > 0 ? Math.round((correct / answered) * 100) : null,
    totalLessons: lessons.length,
    lessonsDone
  };
}

function computePredictedScore() {
  let totalAnswered = 0, weightedSum = 0, weightCovered = 0;
  DOMAINS.forEach(d => {
    const st = getDomainStats(d.id);
    totalAnswered += st.answered;
    if (st.answered > 0) {
      weightedSum += (st.correct / st.answered) * d.weight;
      weightCovered += d.weight;
    }
  });
  if (totalAnswered === 0) return null;
  const rawRate = weightedSum / weightCovered;
  const scaled = Math.round(100 + rawRate * 900);
  return { score: Math.min(1000, Math.max(100, scaled)), totalAnswered, rawRate };
}

function getOutputBestScore(promptId) {
  const hist = progress.outputHistory[promptId];
  if (!hist || hist.length === 0) return null;
  return Math.max(...hist.map(h => h.score || 0));
}

function getOutputClearedCount() {
  return OUTPUT_PROMPTS.filter(p => {
    const best = getOutputBestScore(p.id);
    return best !== null && best >= 75;
  }).length;
}

function updateHeaderScore() {
  const el = document.getElementById('header-score');
  if (!el) return;
  const pred = computePredictedScore();
  if (!pred) {
    el.textContent = '---';
    el.style.color = 'var(--text-muted)';
  } else {
    el.textContent = pred.score;
    el.style.color = pred.score >= 700 ? 'var(--success)' : 'var(--warning)';
  }
}

// =========================================================================
// 1. ROADMAP VIEW
// =========================================================================
function renderRoadmap() {
  const pred = computePredictedScore();
  const lessonsDone = progress.completedLessons.length;
  const cardsMastered = FLASHCARDS.filter(c => progress.flashcards[c.id] === 'mastered').length;
  const wrongCount = QUESTIONS.filter(q => progress.questionStats[q.id]?.lastWrong).length;
  const answeredCount = QUESTIONS.filter(q => progress.questionStats[q.id]?.attempts > 0).length;
  const outputCleared = getOutputClearedCount();
  const bestExam = progress.examHistory.length > 0 ? Math.max(...progress.examHistory.map(e => e.score)) : null;

  let recTitle = 'STEP 1 から学習を始めよう';
  let recDesc = 'まずは「Lesson 01：そもそもクラウド・AWSとは？」を読んで、クラウドの基本イメージをつかみましょう。';
  let recBtn = 'Lesson 01 を開く';
  let recAction = `goToLesson('L1')`;

  const nextLesson = LESSONS.find(l => !progress.completedLessons.includes(l.id));
  if (wrongCount >= 3) {
    recTitle = `間違えた ${wrongCount} 問を今すぐ復習しよう`;
    recDesc = '記憶が新しいうちに苦手問題を潰すのが合格への最短ルートです。';
    recBtn = '苦手問題だけ復習する';
    recAction = `startQuickWrongDrill()`;
  } else if (nextLesson) {
    recTitle = `次のレッスン：${nextLesson.step} ${nextLesson.title}`;
    recDesc = `教科書 ${lessonsDone}/${LESSONS.length} 完了。通勤中に1レッスンずつ読んで全体像を固めましょう。`;
    recBtn = `${nextLesson.step} を読む`;
    recAction = `goToLesson('${nextLesson.id}')`;
  } else if (outputCleared < 5) {
    recTitle = 'アウトプット道場で「自分の言葉」で説明しよう';
    recDesc = `インプット完了！AI採点やオフライン採点で、本当に理解できているか確かめましょう（合格済 ${outputCleared}/${OUTPUT_PROMPTS.length}）。`;
    recBtn = 'アウトプット道場へ';
    recAction = `switchTab('output')`;
  } else if (answeredCount < 45) {
    recTitle = '分野別ドリルで全70問を制覇しよう';
    recDesc = `現在 ${answeredCount}/${QUESTIONS.length} 問解答済み。本番形式の選択肢に慣れましょう。`;
    recBtn = '分野別ドリルへ';
    recAction = `switchTab('drill')`;
  } else {
    recTitle = '本番形式の模擬試験で700点突破を目指そう';
    recDesc = bestExam && bestExam >= 700
      ? `最高スコア ${bestExam} 点で合格圏内！800点以上を安定させて本試験に臨みましょう。`
      : '本番と同じ配点・タイマー付きの模擬試験で実力を測りましょう。';
    recBtn = '模擬試験へ挑戦';
    recAction = `switchTab('exam')`;
  }

  const d1Done = LESSONS.filter(l => l.domain === 1).every(l => progress.completedLessons.includes(l.id));
  const d2Done = LESSONS.filter(l => l.domain === 2).every(l => progress.completedLessons.includes(l.id));
  const d3Done = LESSONS.filter(l => l.domain === 3).every(l => progress.completedLessons.includes(l.id));
  const d4Done = LESSONS.filter(l => l.domain === 4).every(l => progress.completedLessons.includes(l.id));
  const examPassed = progress.examHistory.some(e => e.passed);

  const milestones = [
    { num: 1, title: 'クラウド超入門＆全体像', sub: '第1分野（配点24%）：6大メリット・Well-Architected・移行7R', done: d1Done, action: `goToLesson('L1')`, btn: d1Done ? '復習' : '学ぶ' },
    { num: 2, title: '責任共有モデル＆セキュリティ基礎', sub: '第2分野（配点30%）：IAM・WAF・Shield・GuardDuty・監査', done: d2Done, action: `goToLesson('L3')`, btn: d2Done ? '復習' : '学ぶ' },
    { num: 3, title: 'AWS主要サービス完全攻略', sub: '第3分野（配点34%）：VPC・EC2・Lambda・S3・RDS・AI/ML', done: d3Done, action: `goToLesson('L6')`, btn: d3Done ? '復習' : '学ぶ' },
    { num: 4, title: '料金・コスト管理・2026年最新サポート', sub: '第4分野（配点12%）：Savings Plans・Budgets・Business Support+', done: d4Done, action: `goToLesson('L11')`, btn: d4Done ? '復習' : '学ぶ' },
    { num: 5, title: '自分の言葉で説明（アウトプット道場）', sub: `AI採点＆オフライン採点で本質理解を定着（${outputCleared}/${OUTPUT_PROMPTS.length}問 合格）`, done: outputCleared >= 5, action: `switchTab('output')`, btn: '挑戦' },
    { num: 6, title: '弱点克服＆本番模擬試験で700点突破', sub: '全70問演習＋暗記カード60枚＋本番形式65問/30問模試', done: examPassed, action: `switchTab('exam')`, btn: examPassed ? '再挑戦' : '模試へ' }
  ];

  const scorePct = pred ? Math.min(100, Math.max(0, Math.round(((pred.score - 100) / 900) * 100))) : 0;

  return `
    <div class="stack-5 fade-in">
      <section class="grid-hero">
        <div class="card p-5 stack-4">
          <div class="row-between">
            <div>
              <div class="t-xs bold muted">合格への現在地</div>
              <h2 class="t-xl extrabold" style="margin:4px 0 0;">
                ${pred ? (pred.score >= 700 ? '合格圏内に到達しています！' : '着実に実力がついています') : 'ゼロからAWS合格へスタート'}
              </h2>
            </div>
            <span class="badge ${pred && pred.score >= 700 ? 'soft-success' : 'soft-primary'}">学習 ${progress.streakDays} 日目</span>
          </div>

          <div class="stack-2">
            <div class="row-between">
              <div>
                <div class="t-xs muted">予測換算スコア</div>
                <div class="row" style="align-items:baseline; gap:6px;">
                  <span class="t-3xl extrabold tabular">${pred ? pred.score : '---'}</span>
                  <span class="t-xs muted">/ 1000点（合格ライン 700点）</span>
                </div>
              </div>
              <span class="t-xs bold ${pred && pred.score >= 700 ? 'text-success' : 'muted'}">
                ${pred ? (pred.score >= 700 ? '合格基準クリア' : `合格まであと ${700 - pred.score} 点`) : '問題を解くと算出されます'}
              </span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${scorePct}%; background:${pred && pred.score >= 700 ? 'var(--success)' : 'var(--primary)'};"></div>
              <div style="position:absolute; top:0; bottom:0; left:66.7%; width:2px; background:var(--text); opacity:0.55;" title="合格ライン700点"></div>
            </div>
            <div class="row-between t-xs muted tabular">
              <span>100</span>
              <span>▲ 合格ライン 700</span>
              <span>1000</span>
            </div>
          </div>

          <div class="subcard p-4 row-between">
            <div style="flex:1; min-width:200px;">
              <div class="t-xs bold text-primary">次のおすすめアクション</div>
              <div class="t-base bold" style="margin-top:2px;">${recTitle}</div>
              <div class="t-xs muted" style="margin-top:2px;">${recDesc}</div>
            </div>
            <button type="button" onclick="${recAction}" class="btn btn-primary btn-sm">${recBtn} →</button>
          </div>
        </div>

        <div class="card p-5 stack-3" style="display:flex; flex-direction:column; justify-content:space-between;">
          <h3 class="t-base bold" style="margin:0;">学習サマリー</h3>
          <div class="grid-kpi">
            <div class="subcard p-3">
              <div class="t-xs muted">教科書</div>
              <div class="t-xl extrabold tabular">${lessonsDone}<span class="t-xs muted">/${LESSONS.length}</span></div>
            </div>
            <div class="subcard p-3">
              <div class="t-xs muted">ドリル解答</div>
              <div class="t-xl extrabold tabular">${answeredCount}<span class="t-xs muted">/${QUESTIONS.length}</span></div>
            </div>
            <div class="subcard p-3">
              <div class="t-xs muted">AI道場 合格</div>
              <div class="t-xl extrabold tabular">${outputCleared}<span class="t-xs muted">/${OUTPUT_PROMPTS.length}</span></div>
            </div>
            <div class="subcard p-3">
              <div class="t-xs muted">暗記カード</div>
              <div class="t-xl extrabold tabular">${cardsMastered}<span class="t-xs muted">/${FLASHCARDS.length}</span></div>
            </div>
          </div>
          <div class="row-between t-xs" style="padding-top:4px;">
            <span class="muted">模試ベスト：<strong class="${bestExam >= 700 ? 'text-success' : ''}">${bestExam ?? '---'}</strong></span>
            <button type="button" onclick="${wrongCount > 0 ? 'startQuickWrongDrill()' : "switchTab('drill')"}" class="bold text-primary">
              要復習 ${wrongCount} 問 ${wrongCount > 0 ? '→' : ''}
            </button>
          </div>
        </div>
      </section>

      <!-- 6-Step Roadmap -->
      <section class="card p-5 stack-4">
        <div class="row-between">
          <div>
            <h2 class="t-lg bold" style="margin:0;">ゼロから合格までの 6 ステップ</h2>
            <p class="t-xs muted" style="margin:2px 0 0;">インプット → 自分の言葉でアウトプット（AI採点） → 本番模試の最強サイクルで合格へ。</p>
          </div>
          <span class="t-xs muted">目安：25〜40時間</span>
        </div>
        <div class="stack-2">
          ${milestones.map(m => `
            <div class="subcard p-3 row-between">
              <div class="row" style="align-items:flex-start; flex:1; min-width:210px;">
                <span class="step-circle ${m.done ? 'done' : 'soft-primary'}">${m.done ? '✓' : m.num}</span>
                <div>
                  <div class="row-wrap" style="gap:6px;">
                    <strong class="t-sm">STEP ${m.num}：${m.title}</strong>
                    ${m.done ? '<span class="badge soft-success">完了</span>' : ''}
                  </div>
                  <div class="t-xs muted" style="margin-top:2px;">${m.sub}</div>
                </div>
              </div>
              <button type="button" onclick="${m.action}" class="btn btn-outline btn-sm">${m.btn}</button>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 4 Domain Mastery -->
      <section class="card p-5 stack-4">
        <div class="row-between">
          <h2 class="t-lg bold" style="margin:0;">試験4分野別・攻略状況（CLF-C02配点）</h2>
          <span class="t-xs muted">D2・D3だけで64%</span>
        </div>
        <div class="grid-2">
          ${DOMAINS.map(d => {
            const st = getDomainStats(d.id);
            const accText = st.acc !== null ? `${st.acc}%` : '未演習';
            return `
              <div class="subcard p-4 stack-3">
                <div class="row-between" style="align-items:flex-start;">
                  <div style="flex:1;">
                    <div class="row" style="gap:6px;">
                      <span class="badge soft-primary">${d.code}</span>
                      <strong class="t-sm">${d.name}</strong>
                    </div>
                    <div class="t-xs muted" style="margin-top:4px;">${d.desc}</div>
                  </div>
                  <span class="badge soft-muted tabular">配点 ${d.weight}%</span>
                </div>
                <div class="stack-2">
                  <div class="row-between t-xs">
                    <span class="muted">教科書 ${st.lessonsDone}/${st.totalLessons} ・ 演習 ${st.answered}/${st.totalQ}問</span>
                    <strong class="tabular">正答率：${accText}</strong>
                  </div>
                  <div class="progress-track progress-track-sm">
                    <div class="progress-fill" style="width:${st.acc ?? 0}%; background:${d.color};"></div>
                  </div>
                </div>
                <div class="row t-xs" style="gap:12px;">
                  <button type="button" onclick="openDomainLesson(${d.id})" class="bold text-primary">教科書を見る</button>
                  <button type="button" onclick="startDomainDrill(${d.id})" class="bold text-primary">ドリルを解く</button>
                  <button type="button" onclick="openDomainOutput(${d.id})" class="bold text-primary">AI道場で説明</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    </div>
  `;
}

// =========================================================================
// 2. LESSONS VIEW
// =========================================================================
function renderSharedResponsibilityWidget() {
  const modes = {
    ec2: {
      desc: '自由度が高い分、ゲストOSパッチ適用やOS内ファイアウォールは顧客の責任です。',
      customer: ['顧客データ・アプリ・IAMアクセス管理', '暗号化（クライアント側・サーバー側・通信）', 'セキュリティグループ・NACL・VPC設定', 'ゲストOSのセキュリティパッチ適用＆OS設定'],
      aws: ['仮想化レイヤー（ハイパーバイザー）', '物理サーバー・ストレージ・ネットワーク機器', '物理データセンターの警備・電源・冷却・リージョン/AZ']
    },
    rds: {
      desc: 'OSやDBエンジンのパッチ適用・バックアップ基盤はAWSにお任せ！',
      customer: ['データベース内の顧客データ・スキーマ管理', 'IAM権限・DBユーザー管理・暗号化有効化', 'VPC・セキュリティグループによる接続制限'],
      aws: ['DBエンジンのパッチ適用＆OS管理・パッチ適用', '仮想化レイヤー・ハードウェア・ストレージ基盤', '物理データセンターの警備・電源・冷却・リージョン/AZ']
    },
    s3: {
      desc: 'サーバーやOSの存在を意識する必要がなく、顧客はデータと権限に集中できます。',
      customer: ['保存する顧客データ・コード', 'バケットポリシー・IAM権限・パブリックアクセスブロック', '暗号化オプションの選択・有効化'],
      aws: ['プラットフォーム管理・OS・仮想化レイヤー', '耐障害性（複数AZ自動複製）・ハードウェア保守', '物理データセンターの警備・電源・冷却・リージョン/AZ']
    }
  };
  const m = modes[ui.sharedModelMode] || modes.ec2;
  return `
    <div class="subcard p-4 stack-3">
      <div class="row-between">
        <div>
          <div class="t-xs bold text-primary">インタラクティブ図解：サービス別・責任境界線</div>
          <div class="t-xs muted">タップしてAWSと顧客の責任範囲の動きを確認</div>
        </div>
        <div class="row-wrap" style="gap:6px;">
          ${['ec2', 'rds', 's3'].map(k => `
            <button type="button" onclick="setSharedModelMode('${k}')" class="btn btn-sm ${ui.sharedModelMode === k ? 'btn-primary' : 'btn-outline'}">
              ${k === 'ec2' ? 'EC2 (IaaS)' : k === 'rds' ? 'RDS (マネージド)' : 'S3 / Lambda'}
            </button>
          `).join('')}
        </div>
      </div>
      <div class="t-xs bold">${m.desc}</div>
      <div class="grid-2">
        <div class="callout callout-warning stack-2">
          <div class="t-xs bold text-warning">顧客の責任（クラウド「内」）</div>
          <ul class="t-xs stack-2" style="margin:0; padding-left:16px;">
            ${m.customer.map(x => `<li>${x}</li>`).join('')}
          </ul>
        </div>
        <div class="callout callout-primary stack-2">
          <div class="t-xs bold text-primary">AWSの責任（クラウド「の」）</div>
          <ul class="t-xs stack-2" style="margin:0; padding-left:16px;">
            ${m.aws.map(x => `<li>${x}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function renderGlobalInfraSvg() {
  return `
    <div class="subcard p-4 stack-2">
      <div class="t-xs bold text-primary">図解：AWSグローバルインフラの3階層（マルチAZで高可用性）</div>
      <!-- Mobile Vertical Visual (no horizontal scroll on iPhone) -->
      <div class="infra-mobile">
        <div class="infra-box-region">
          <div class="t-sm bold text-primary">AWS リージョン（例：東京）</div>
          <div class="t-xs muted" style="margin-top:2px;">独立した地理的エリア（法規制・データ主権の単位）</div>
          <div class="infra-az-grid">
            <div class="infra-az-card">
              <div class="t-xs bold">AZ-a</div>
              <div class="t-xs muted" style="margin-top:2px;">独立DC</div>
              <div class="badge soft-primary" style="margin-top:6px; font-size:11px;">EC2/RDS</div>
            </div>
            <div class="infra-az-card">
              <div class="t-xs bold">AZ-c</div>
              <div class="t-xs muted" style="margin-top:2px;">電源分離</div>
              <div class="badge soft-primary" style="margin-top:6px; font-size:11px;">EC2/RDS</div>
            </div>
            <div class="infra-az-card">
              <div class="t-xs bold">AZ-d</div>
              <div class="t-xs muted" style="margin-top:2px;">光回線接続</div>
              <div class="badge soft-primary" style="margin-top:6px; font-size:11px;">冗長待機</div>
            </div>
          </div>
        </div>
        <div class="infra-arrow">↓ 世界中のキャッシュ拠点へ高速配信 ↓</div>
        <div class="infra-box-edge">
          <div class="row-between">
            <span class="t-sm bold text-success">エッジロケーション</span>
            <span class="badge soft-success">CloudFront CDN</span>
          </div>
          <div class="t-xs muted" style="margin-top:4px;">世界数百拠点に画像・動画をキャッシュして、ユーザーに最も近い場所から低遅延で配信します。</div>
        </div>
      </div>

      <!-- Desktop Wide SVG -->
      <div class="infra-desktop" style="overflow-x:auto;">
        <svg viewBox="0 0 680 230" style="width:100%; min-width:520px; height:auto;" role="img" aria-label="AWSグローバルインフラ構造図">
          <rect x="12" y="14" width="440" height="202" rx="12" fill="none" stroke="var(--primary)" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="28" y="38" fill="var(--primary)" font-size="13" font-weight="700">AWS リージョン（例：東京 ap-northeast-1）</text>
          <text x="28" y="56" fill="var(--text-muted)" font-size="12">独立した地理的エリア（データ主権・法規制の単位）</text>

          <rect x="28" y="74" width="124" height="124" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
          <text x="42" y="98" fill="var(--text)" font-size="12" font-weight="700">AZ-a</text>
          <text x="42" y="118" fill="var(--text-muted)" font-size="12">独立データ</text>
          <text x="42" y="135" fill="var(--text-muted)" font-size="12">センター群</text>
          <rect x="42" y="152" width="96" height="30" rx="5" fill="var(--primary)" opacity="0.16"/>
          <text x="54" y="171" fill="var(--text)" font-size="12" font-weight="600">EC2 / RDS</text>

          <rect x="170" y="74" width="124" height="124" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
          <text x="184" y="98" fill="var(--text)" font-size="12" font-weight="700">AZ-c</text>
          <text x="184" y="118" fill="var(--text-muted)" font-size="12">電源・冷却を</text>
          <text x="184" y="135" fill="var(--text-muted)" font-size="12">物理的に分離</text>
          <rect x="184" y="152" width="96" height="30" rx="5" fill="var(--primary)" opacity="0.16"/>
          <text x="196" y="171" fill="var(--text)" font-size="12" font-weight="600">EC2 / RDS</text>

          <rect x="312" y="74" width="124" height="124" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
          <text x="326" y="98" fill="var(--text)" font-size="12" font-weight="700">AZ-d</text>
          <text x="326" y="118" fill="var(--text-muted)" font-size="12">高速光回線で</text>
          <text x="326" y="135" fill="var(--text-muted)" font-size="12">低遅延接続</text>
          <rect x="326" y="152" width="96" height="30" rx="5" fill="var(--primary)" opacity="0.16"/>
          <text x="338" y="171" fill="var(--text)" font-size="12" font-weight="600">冗長スタンバイ</text>

          <line x1="452" y1="115" x2="486" y2="115" stroke="var(--success)" stroke-width="2.5"/>
          <polygon points="486,109 498,115 486,121" fill="var(--success)"/>

          <rect x="502" y="34" width="166" height="162" rx="10" fill="var(--surface)" stroke="var(--success)" stroke-width="2"/>
          <text x="518" y="60" fill="var(--success)" font-size="13" font-weight="700">エッジロケーション</text>
          <text x="518" y="82" fill="var(--text-muted)" font-size="12">世界中に数百拠点</text>
          <rect x="518" y="98" width="134" height="34" rx="6" fill="var(--success)" opacity="0.15"/>
          <text x="528" y="119" fill="var(--text)" font-size="12" font-weight="600">CloudFront CDN</text>
          <text x="518" y="156" fill="var(--text-muted)" font-size="12">画像・動画をユーザー</text>
          <text x="518" y="174" fill="var(--text-muted)" font-size="12">近くでキャッシュ配信</text>
        </svg>
      </div>
    </div>
  `;
}

function renderLessons() {
  const lesson = LESSONS.find(l => l.id === ui.selectedLessonId) || LESSONS[0];
  const isDone = progress.completedLessons.includes(lesson.id);
  const currIdx = LESSONS.findIndex(l => l.id === lesson.id);
  const prevLesson = currIdx > 0 ? LESSONS[currIdx - 1] : null;
  const nextLesson = currIdx < LESSONS.length - 1 ? LESSONS[currIdx + 1] : null;

  return `
    <div class="grid-lessons fade-in">
      <aside class="${ui.mobileLessonDetail ? 'hide-mobile' : ''}">
        <div class="card p-4 stack-3">
          <div class="row-between">
            <h2 class="t-sm bold" style="margin:0;">全12レッスン目次</h2>
            <span class="t-xs bold text-primary tabular">${progress.completedLessons.length}/${LESSONS.length} 完了</span>
          </div>
          <div class="stack-2">
            ${LESSONS.map(l => {
              const done = progress.completedLessons.includes(l.id);
              const active = l.id === lesson.id;
              return `
                <button type="button" onclick="selectLesson('${l.id}')" class="lesson-item ${active ? 'active' : ''}">
                  <span class="step-circle ${done ? 'done' : 'soft-muted'}">${done ? '✓' : l.step.replace('Lesson ', '')}</span>
                  <div style="flex:1; min-width:0;">
                    <div class="t-xs muted">D${l.domain} • ${l.duration}</div>
                    <div class="t-sm bold ${active ? 'text-primary' : ''}" style="line-height:1.4; margin-top:2px;">${l.title}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </aside>

      <article class="stack-3 ${ui.mobileLessonDetail ? '' : 'hide-mobile'}">
        <button type="button" onclick="closeMobileLesson()" class="btn btn-outline btn-sm only-mobile">← レッスン一覧へ戻る</button>
        <div class="card p-5 stack-5">
          <div class="stack-2" style="padding-bottom:14px; border-bottom:1px solid var(--border);">
            <div class="row-between">
              <div class="row-wrap">
                ${getDomainBadge(lesson.domain)}
                <span class="t-xs muted">${lesson.step} • 目安 ${lesson.duration}</span>
              </div>
              <button type="button" onclick="toggleLessonDone('${lesson.id}')" class="btn btn-sm ${isDone ? 'soft-success' : 'btn-outline'}">
                ${isDone ? '✓ 学習済み' : '完了にする'}
              </button>
            </div>
            <h2 class="t-xl extrabold" style="margin:4px 0 0; line-height:1.35;">${lesson.title}</h2>
            <p class="t-sm muted" style="margin:0;">${lesson.subtitle}</p>
          </div>

          <div class="callout callout-primary stack-2">
            <div class="t-xs bold text-primary">ゼロからわかる「たとえ話」</div>
            <div class="lesson-prose">${lesson.analogy}</div>
          </div>

          ${lesson.interactive === 'shared-responsibility' ? renderSharedResponsibilityWidget() : ''}
          ${lesson.interactive === 'global-infra' ? renderGlobalInfraSvg() : ''}

          <div class="stack-5">
            ${lesson.sections.map(sec => {
              if (sec.type === 'table') {
                return `
                  <div class="stack-2">
                    <h3 class="t-base bold" style="margin:0;">${sec.heading}</h3>
                    ${renderResponsiveTable(sec.headers, sec.rows, { accentSecond: true })}
                  </div>
                `;
              }
              return `
                <div class="stack-2">
                  <h3 class="t-base bold" style="margin:0;">${sec.heading}</h3>
                  <div class="stack-2">
                    ${sec.items.map(it => `<div class="subcard p-3 lesson-prose">${it}</div>`).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="callout callout-warning stack-2">
            <div class="t-xs bold text-warning">試験の決め手・暗記ポイント</div>
            <div class="lesson-prose">${lesson.tip}</div>
          </div>

          <!-- Mini Quiz -->
          <div class="stack-3" style="padding-top:16px; border-top:1px solid var(--border);">
            <h3 class="t-base bold" style="margin:0;">理解度チェック（ミニ確認クイズ）</h3>
            ${lesson.miniQuiz.map((mq, qi) => {
              const key = `${lesson.id}-${qi}`;
              const chosen = ui.miniQuizSelections[key];
              const answered = chosen !== undefined;
              const isCorrect = answered && chosen === mq.answer;
              return `
                <div class="subcard p-4 stack-3">
                  <div class="t-sm bold">Q${qi + 1}. ${mq.q}</div>
                  <div class="stack-2">
                    ${mq.options.map((opt, oi) => {
                      let cls = '';
                      if (answered) {
                        if (oi === mq.answer) cls = 'option-correct';
                        else if (oi === chosen && oi !== mq.answer) cls = 'option-wrong';
                      }
                      return `
                        <button type="button" onclick="answerMiniQuiz('${lesson.id}', ${qi}, ${oi})" class="option-card ${cls}">
                          <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                          <span>${opt}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${answered ? `
                    <div class="callout ${isCorrect ? 'callout-success' : 'callout-error'} t-xs">
                      <strong>${isCorrect ? '✓ 正解！' : '✕ 惜しい！正解は ' + String.fromCharCode(65 + mq.answer) + ' です。'}</strong>
                      <div style="margin-top:4px; color:var(--text);">${mq.explain}</div>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <div class="row-between" style="padding-top:14px; border-top:1px solid var(--border);">
            <div>
              ${prevLesson ? `<button type="button" onclick="selectLesson('${prevLesson.id}')" class="btn btn-outline btn-sm">← ${prevLesson.step}</button>` : ''}
            </div>
            <div class="row-wrap">
              <button type="button" onclick="openDomainOutput(${lesson.domain})" class="btn btn-outline btn-sm">この分野をAI道場で説明</button>
              ${!isDone
                ? `<button type="button" onclick="completeAndNext('${lesson.id}', '${nextLesson ? nextLesson.id : ''}')" class="btn btn-primary btn-sm">${nextLesson ? '完了して次へ →' : '全レッスン完了！'}</button>`
                : (nextLesson
                  ? `<button type="button" onclick="selectLesson('${nextLesson.id}')" class="btn btn-primary btn-sm">次へ：${nextLesson.step} →</button>`
                  : `<button type="button" onclick="switchTab('output')" class="btn btn-primary btn-sm">アウトプット道場へ →</button>`)
              }
            </div>
          </div>
        </div>
      </article>
    </div>
  `;
}

// =========================================================================
// 3. SERVICES ENCYCLOPEDIA & COMPARISONS VIEW
// =========================================================================
function renderServices() {
  const q = ui.serviceQuery.trim().toLowerCase();
  const filtered = SERVICES.filter(s => {
    const matchCat = ui.serviceCategory === 'すべて' || s.cat === ui.serviceCategory;
    if (!matchCat) return false;
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.short.toLowerCase().includes(q) ||
      s.detail.toLowerCase().includes(q) ||
      s.keywords.some(k => k.toLowerCase().includes(q))
    );
  });

  return `
    <div class="stack-4 fade-in">
      <div class="row-between">
        <div class="segmented desktop-table">
          <button type="button" onclick="setServiceSubTab('catalog')" class="${ui.serviceSubTab === 'catalog' ? 'active' : ''}">サービス図鑑 (${SERVICES.length})</button>
          <button type="button" onclick="setServiceSubTab('compare')" class="${ui.serviceSubTab === 'compare' ? 'active' : ''}">激似比較シート (${COMPARISONS.length})</button>
        </div>
        ${ui.serviceSubTab === 'catalog' ? `
          <div style="width:100%; max-width:340px;">
            <input id="service-search-input" type="search" value="${escapeHtml(ui.serviceQuery)}" oninput="onServiceSearch(this.value)" placeholder="検索（例: DDoS, 暗号化, S3）" class="input" style="padding:8px 12px;" />
          </div>
        ` : ''}
      </div>

      ${ui.serviceSubTab === 'catalog' ? `
        <div class="pill-row">
          ${SERVICE_CATEGORIES.map(cat => `
            <button type="button" onclick="setServiceCategory('${cat}')" class="pill ${ui.serviceCategory === cat ? 'active' : ''}">${cat}</button>
          `).join('')}
        </div>
        ${filtered.length === 0 ? `
          <div class="card p-6 text-center muted t-sm">該当するサービスが見つかりませんでした。</div>
        ` : `
          <div class="grid-3">
            ${filtered.map(s => `
              <div class="card p-4" style="display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
                <div class="stack-2">
                  <div class="row-between">
                    <span class="badge soft-muted">${s.cat}</span>
                    <span class="t-xs muted">D${s.domain}</span>
                  </div>
                  <h3 class="t-base bold" style="margin:0;">${s.name}</h3>
                  <div class="t-xs bold text-primary">${s.short}</div>
                  <div class="t-xs muted">${s.detail}</div>
                </div>
                <div class="row-wrap" style="padding-top:10px; border-top:1px solid var(--border); gap:5px;">
                  ${s.keywords.map(k => `<span class="badge soft-primary">${k}</span>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        `}
      ` : `
        <div class="stack-4">
          <p class="t-sm muted" style="margin:0;">試験で混同しやすい「激似サービスの違い」をまとめました。通勤中の直前確認に最適です。</p>
          ${COMPARISONS.map(comp => `
            <div class="card p-4 stack-3">
              <div class="row-between">
                <h3 class="t-base bold" style="margin:0; line-height:1.4;">${comp.title}</h3>
                <span class="badge soft-warning">${comp.tag}</span>
              </div>
              ${renderResponsiveTable(['サービス / 機能', 'ひとこと役割', '試験での決め手'], comp.rows, {
                accentSecond: true,
                desktopAccentSecond: true,
                desktopMutedThird: true,
                desktopNoWrapFirst: true
              })}
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;
}

// =========================================================================
// 4. FLASHCARDS VIEW
// =========================================================================
function buildFlashcardDeck() {
  const deck = FLASHCARDS.filter(c => {
    if (ui.fcDomain !== 'all' && c.domain !== Number(ui.fcDomain)) return false;
    const st = progress.flashcards[c.id] || 'new';
    if (ui.fcFilter === 'unmastered' && st === 'mastered') return false;
    if (ui.fcFilter === 'fuzzy' && st !== 'fuzzy') return false;
    return true;
  });
  const order = { fuzzy: 0, new: 1, mastered: 2 };
  deck.sort((a, b) => order[progress.flashcards[a.id] || 'new'] - order[progress.flashcards[b.id] || 'new']);
  ui.fcDeck = deck;
  if (ui.fcIndex >= deck.length) ui.fcIndex = 0;
}

function renderFlashcards() {
  buildFlashcardDeck();
  const masteredCount = FLASHCARDS.filter(c => progress.flashcards[c.id] === 'mastered').length;
  const fuzzyCount = FLASHCARDS.filter(c => progress.flashcards[c.id] === 'fuzzy').length;
  const card = ui.fcDeck[ui.fcIndex];
  const status = card ? (progress.flashcards[card.id] || 'new') : 'new';

  return `
    <div class="narrow stack-4 fade-in">
      <div class="card p-4 stack-3">
        <div class="row-between">
          <div>
            <h2 class="t-base bold" style="margin:0;">暗記フラッシュカード（全${FLASHCARDS.length}枚）</h2>
            <p class="t-xs muted" style="margin:2px 0 0;">タップで答えを表示し、定着度を記録しましょう</p>
          </div>
          <div class="row">
            <span class="badge soft-success">習得 ${masteredCount}</span>
            <span class="badge soft-warning">復習 ${fuzzyCount}</span>
          </div>
        </div>
        <div class="row-wrap">
          <select onchange="setFcDomain(this.value)" class="select" style="width:auto; min-width:150px; padding:6px 10px; font-size:13px;">
            <option value="all" ${ui.fcDomain === 'all' ? 'selected' : ''}>すべての分野</option>
            ${DOMAINS.map(d => `<option value="${d.id}" ${String(ui.fcDomain) === String(d.id) ? 'selected' : ''}>${d.code}：${d.name}</option>`).join('')}
          </select>
          <div class="segmented">
            ${[{ id: 'all', label: 'すべて' }, { id: 'unmastered', label: '未習得' }, { id: 'fuzzy', label: 'あいまい' }].map(f => `
              <button type="button" onclick="setFcFilter('${f.id}')" class="${ui.fcFilter === f.id ? 'active' : ''}">${f.label}</button>
            `).join('')}
          </div>
          <button type="button" onclick="shuffleFlashcards()" class="btn btn-outline btn-sm" style="margin-left:auto;">シャッフル</button>
        </div>
      </div>

      ${!card ? `
        <div class="card p-6 text-center stack-3">
          <div class="t-base bold">この条件のカードはすべてクリアしました！</div>
          <button type="button" onclick="resetFcFilters()" class="btn btn-primary btn-sm">すべてのカードを表示</button>
        </div>
      ` : `
        <div class="perspective">
          <div onclick="flipFlashcard()" class="flip-inner ${ui.fcFlipped ? 'is-flipped' : ''}" role="button" tabindex="0">
            <div class="flip-face">
              <div class="row-between">
                <div class="row">
                  ${getDomainBadge(card.domain)}
                  ${status === 'mastered' ? '<span class="badge soft-success">習得済</span>' : status === 'fuzzy' ? '<span class="badge soft-warning">要復習</span>' : ''}
                </div>
                <span class="t-xs mono muted tabular">${ui.fcIndex + 1} / ${ui.fcDeck.length}</span>
              </div>
              <div class="text-center stack-2" style="margin:20px 0;">
                <div class="t-xs bold muted">QUESTION</div>
                <div class="t-lg extrabold">${card.front}</div>
              </div>
              <div class="text-center t-xs muted">タップして答えを表示</div>
            </div>
            <div class="flip-face flip-back">
              <div class="row-between">
                <span class="t-xs bold text-primary">ANSWER & 試験ポイント</span>
                <span class="t-xs mono muted tabular">${ui.fcIndex + 1} / ${ui.fcDeck.length}</span>
              </div>
              <div class="stack-3" style="margin:14px 0;">
                <div class="t-base bold">${card.back}</div>
                <div class="callout callout-primary t-xs bold">キーワード：${card.hint}</div>
              </div>
              <div class="text-center t-xs muted">下のボタンで定着度を記録</div>
            </div>
          </div>
        </div>

        <div class="grid-3" style="grid-template-columns:repeat(3, 1fr); gap:8px;">
          <button type="button" onclick="rateFlashcard('${card.id}', 'new')" class="btn btn-outline text-error" style="padding:10px 6px;">まだ</button>
          <button type="button" onclick="rateFlashcard('${card.id}', 'fuzzy')" class="btn btn-outline text-warning" style="padding:10px 6px;">あいまい</button>
          <button type="button" onclick="rateFlashcard('${card.id}', 'mastered')" class="btn btn-success" style="padding:10px 6px;">覚えた！</button>
        </div>

        <div class="row-between">
          <button type="button" onclick="moveFlashcard(-1)" class="btn btn-outline btn-sm">← 前へ</button>
          <button type="button" onclick="flipFlashcard()" class="btn-ghost t-xs bold">表裏切替</button>
          <button type="button" onclick="moveFlashcard(1)" class="btn btn-outline btn-sm">次へ →</button>
        </div>
      `}
    </div>
  `;
}

// =========================================================================
// 5. TOPIC DRILL VIEW
// =========================================================================
function getFilteredDrillQuestions() {
  return QUESTIONS.filter(q => {
    if (ui.drillDomain !== 'all' && q.domain !== Number(ui.drillDomain)) return false;
    const st = progress.questionStats[q.id];
    if (ui.drillFilter === 'wrong') return !!(st && st.lastWrong);
    if (ui.drillFilter === 'unanswered') return !(st && st.attempts > 0);
    if (ui.drillFilter === 'bookmarked') return progress.bookmarks.includes(q.id);
    return true;
  });
}

function renderDrill() {
  if (ui.drillMode === 'setup') {
    const pool = getFilteredDrillQuestions();
    const wrongAll = QUESTIONS.filter(q => progress.questionStats[q.id]?.lastWrong).length;
    const unansAll = QUESTIONS.filter(q => !progress.questionStats[q.id]?.attempts).length;
    const bmAll = progress.bookmarks.length;

    return `
      <div class="narrow stack-4 fade-in">
        <div class="card p-5 stack-5">
          <div>
            <h2 class="t-lg bold" style="margin:0;">分野別・弱点克服ドリル（全${QUESTIONS.length}問）</h2>
            <p class="t-xs muted" style="margin:4px 0 0;">1問ごとに詳しい解説と「試験の決め手キーワード」を確認できます。複数選択（2つ選べ）対応。</p>
          </div>

          <div class="stack-2">
            <div class="t-xs bold muted">1. 出題分野を選択</div>
            <div class="grid-2">
              <button type="button" onclick="setDrillDomain('all')" class="option-card ${ui.drillDomain === 'all' ? 'option-selected bold' : ''}">
                <span>全分野ミックス（全${QUESTIONS.length}問）</span>
              </button>
              ${DOMAINS.map(d => {
                const cnt = QUESTIONS.filter(q => q.domain === d.id).length;
                return `
                  <button type="button" onclick="setDrillDomain('${d.id}')" class="option-card ${String(ui.drillDomain) === String(d.id) ? 'option-selected bold' : ''}">
                    <span>${d.code}：${d.name}（${cnt}問）</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="stack-2">
            <div class="t-xs bold muted">2. 絞り込み条件</div>
            <div class="grid-4">
              ${[
                { id: 'all', label: 'すべて', count: QUESTIONS.length },
                { id: 'wrong', label: '間違えた問題', count: wrongAll },
                { id: 'unanswered', label: '未解答', count: unansAll },
                { id: 'bookmarked', label: 'ブックマーク', count: bmAll }
              ].map(f => `
                <button type="button" onclick="setDrillFilter('${f.id}')" class="subcard p-3 text-center ${ui.drillFilter === f.id ? 'option-selected bold' : ''}">
                  <div class="t-xs bold">${f.label}</div>
                  <div class="t-xs muted tabular" style="margin-top:2px;">${f.count}問</div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="stack-2">
            <div class="t-xs bold muted">3. 出題数</div>
            <div class="row-wrap">
              ${[5, 10, 20, 999].map(n => `
                <button type="button" onclick="setDrillCount(${n})" class="btn btn-sm ${ui.drillCount === n ? 'btn-primary' : 'btn-outline'}">
                  ${n === 999 ? '該当全問' : `${n}問`}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="row-between" style="padding-top:12px; border-top:1px solid var(--border);">
            <span class="t-xs muted">対象問題：<strong style="color:var(--text);" class="tabular">${pool.length}問</strong></span>
            <button type="button" onclick="startDrill()" ${pool.length === 0 ? 'disabled' : ''} class="btn btn-primary">ドリルを開始 →</button>
          </div>
        </div>
      </div>
    `;
  }

  if (ui.drillMode === 'summary') {
    const total = ui.drillSessionResults.length;
    const correct = ui.drillSessionResults.filter(r => r.correct).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const wrongInSession = ui.drillSessionResults.filter(r => !r.correct);

    return `
      <div class="narrow stack-4 fade-in">
        <div class="card p-6 text-center stack-3">
          <div class="t-xs bold muted">DRILL COMPLETE</div>
          <div class="t-3xl extrabold tabular ${pct >= 70 ? 'text-success' : 'text-warning'}">${correct} / ${total} 問正解（${pct}%）</div>
          <p class="t-sm muted" style="margin:0;">
            ${pct >= 80 ? '素晴らしい理解度です！アウトプット道場や本番模試へ進みましょう。' : pct >= 70 ? '合格ライン相当です！間違えた問題を復習して確実にしましょう。' : '解説の決め手キーワードを押さえると一気に正答率が伸びます！'}
          </p>
          <div class="row-wrap" style="justify-content:center; padding-top:6px;">
            ${wrongInSession.length > 0 ? `<button type="button" onclick="retrySessionWrong()" class="btn btn-primary btn-sm">今回間違えた ${wrongInSession.length} 問を再挑戦</button>` : ''}
            <button type="button" onclick="exitDrill()" class="btn btn-outline btn-sm">設定へ戻る</button>
          </div>
        </div>

        <div class="card p-5 stack-3">
          <h3 class="t-sm bold" style="margin:0;">今回の解答一覧</h3>
          <div class="stack-2">
            ${ui.drillSessionResults.map((r, i) => `
              <div class="subcard p-3 stack-2 t-xs">
                <div class="row">
                  <span class="badge ${r.correct ? 'soft-success' : 'soft-error'}">${r.correct ? '正解' : '不正解'}</span>
                  <span class="muted">D${r.q.domain}</span>
                </div>
                <div class="bold">${i + 1}. ${r.q.q}</div>
                <div class="bold text-primary">決め手：${r.q.keyword}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  const q = ui.drillQueue[ui.drillIndex];
  const isBm = progress.bookmarks.includes(q.id);
  const isCorrect = ui.drillChecked && arraysEqualSorted(ui.drillSelected, q.answer);
  const requiredCount = q.answer.length;
  const canCheck = ui.drillSelected.length === requiredCount;

  return `
    <div class="narrow stack-3 fade-in">
      <div class="row-between t-xs">
        <button type="button" onclick="exitDrill()" class="btn-ghost bold">← 中断して設定へ</button>
        <strong class="tabular">${ui.drillIndex + 1} / ${ui.drillQueue.length} 問</strong>
      </div>
      <div class="progress-track progress-track-sm">
        <div class="progress-fill" style="width:${Math.round(((ui.drillIndex + (ui.drillChecked ? 1 : 0)) / ui.drillQueue.length) * 100)}%; background:var(--primary);"></div>
      </div>

      <div class="card p-5 stack-4">
        <div class="row-between">
          <div class="row-wrap">
            ${getDomainBadge(q.domain)}
            ${q.multi ? '<span class="badge soft-warning">2つ選択</span>' : ''}
          </div>
          <button type="button" onclick="toggleBookmark('${q.id}')" class="btn btn-sm ${isBm ? 'soft-warning' : 'btn-outline'}">
            ${isBm ? '★ 保存済' : '☆ 保存'}
          </button>
        </div>

        <div class="t-base bold" style="line-height:1.6;">${q.q}</div>

        <div class="stack-2">
          ${q.options.map((opt, oi) => {
            const selected = ui.drillSelected.includes(oi);
            const inAns = q.answer.includes(oi);
            let cls = '';
            if (!ui.drillChecked && selected) cls = 'option-selected';
            if (ui.drillChecked) {
              if (inAns) cls = 'option-correct';
              else if (selected && !inAns) cls = 'option-wrong';
            }
            return `
              <button type="button" ${ui.drillChecked ? 'disabled' : ''} onclick="selectDrillOption(${oi})" class="option-card ${cls}">
                <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                <span>${opt}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${!ui.drillChecked ? `
          <div class="row-between" style="padding-top:6px;">
            <span class="t-xs muted">${q.multi ? `${ui.drillSelected.length}/${requiredCount} 個選択中` : '1つ選んで確定'}</span>
            <button type="button" onclick="checkDrillAnswer()" ${!canCheck ? 'disabled' : ''} class="btn btn-primary">回答を確定する</button>
          </div>
        ` : `
          <div class="callout ${isCorrect ? 'callout-success' : 'callout-error'} stack-2">
            <div class="row-between">
              <strong class="t-sm">${isCorrect ? '✓ 正解です！' : '✕ 不正解（正解：' + q.answer.map(a => String.fromCharCode(65 + a)).join('・') + '）'}</strong>
              <span class="badge soft-primary">${q.keyword}</span>
            </div>
            <div class="t-sm" style="color:var(--text);">${q.explain}</div>
          </div>
          <div style="display:flex; justify-content:flex-end;">
            <button type="button" onclick="nextDrillQuestion()" class="btn btn-primary">
              ${ui.drillIndex + 1 < ui.drillQueue.length ? '次の問題へ →' : '結果を見る →'}
            </button>
          </div>
        `}
      </div>
    </div>
  `;
}

// =========================================================================
// 6. OUTPUT DOJO VIEW & LLM GRADING ENGINE (Free-Form Explanation Trainer)
// =========================================================================
function getActiveOutputPrompt() {
  if (ui.outputCustomMode) {
    return {
      id: 'CUSTOM',
      domain: 0,
      level: '自由',
      title: ui.outputCustomTopic.trim() || '自由テーマでアウトプット',
      scenario: '自分で決めたAWSテーマ（例：「S3とEBSの違い」「責任共有モデルとは」）について、IT初心者に説明するつもりで自由に書いてみましょう。',
      hint: '「一言でいうと何か」「どんな場面で使うか」「似ているものとの違い」の3点を押さえると分かりやすくなります。',
      rubric: [],
      modelAnswer: ''
    };
  }
  return OUTPUT_PROMPTS.find(p => p.id === ui.outputPromptId) || OUTPUT_PROMPTS[0];
}

function renderOutputResultCard(res) {
  if (!res) return '';
  const isAi = res.mode === 'ai';
  const passColor = res.score >= 80 ? 'text-success' : res.score >= 60 ? 'text-warning' : 'text-error';
  const badgeCls = res.score >= 80 ? 'soft-success' : res.score >= 60 ? 'soft-warning' : 'soft-error';

  return `
    <div class="card p-5 stack-4 fade-in" style="border-color:${res.score >= 80 ? 'var(--success)' : 'var(--primary)'};">
      <div class="row-between">
        <div>
          <span class="badge ${isAi ? 'soft-primary' : 'soft-muted'}">${isAi ? '🤖 AI詳細採点レポート' : '⚡ オフライン即時採点'}</span>
          <div class="t-xs muted" style="margin-top:4px;">${res.date || ''}</div>
        </div>
        <div style="text-align:right;">
          <div class="t-2xl extrabold tabular ${passColor}">${res.score}<span class="t-xs muted"> / 100点</span></div>
          <span class="badge ${badgeCls}">${escapeHtml(res.verdict || (res.score >= 80 ? '合格レベル' : 'あと一歩'))}</span>
        </div>
      </div>

      ${res.summary ? `<div class="callout callout-primary t-sm">${escapeHtml(res.summary)}</div>` : ''}

      ${isAi ? `
        ${res.strengths && res.strengths.length ? `
          <div class="stack-2">
            <div class="t-xs bold text-success">✓ しっかり理解できている点</div>
            <ul class="t-sm stack-2" style="margin:0; padding-left:18px;">
              ${res.strengths.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${res.improvements && res.improvements.length ? `
          <div class="stack-2">
            <div class="t-xs bold text-warning">▲ 抜け漏れ・ブラッシュアップするとさらに良い点</div>
            <ul class="t-sm stack-2" style="margin:0; padding-left:18px;">
              ${res.improvements.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
        ${res.improvedAnswer ? `
          <div class="subcard p-4 stack-2">
            <div class="t-xs bold text-primary">✨ あなたの回答をベースにした合格レベル改善例</div>
            <div class="t-sm">${escapeHtml(res.improvedAnswer)}</div>
          </div>
        ` : ''}
        ${res.followUpQuestion ? `
          <div class="callout callout-warning stack-2">
            <div class="t-xs bold text-warning">💬 理解をさらに深める追加の1問</div>
            <div class="t-sm">${escapeHtml(res.followUpQuestion)}</div>
          </div>
        ` : ''}
      ` : `
        <div class="stack-2">
          <div class="t-xs bold muted">必須概念の網羅チェック（${res.matched.length} / ${res.matched.length + res.missed.length} 項目）</div>
          <div class="stack-2">
            ${res.matched.map(m => `<div class="subcard p-2 t-xs"><span class="bold text-success">✓ 網羅済：</span>${escapeHtml(m)}</div>`).join('')}
            ${res.missed.map(m => `<div class="subcard p-2 t-xs"><span class="bold text-warning">△ 未言及：</span>${escapeHtml(m)}</div>`).join('')}
          </div>
        </div>
        <div class="t-xs muted">
          ※ オフライン採点はキーワード網羅チェックです。表現の正確さや論理構成まで踏み込んで採点したい場合は、上部の「AI設定」からAPIキーを設定するか「プロンプトコピー」をご利用ください。
        </div>
      `}
    </div>
  `;
}

function renderOutputDojo() {
  const prompt = getActiveOutputPrompt();
  const filteredList = OUTPUT_PROMPTS.filter(p => ui.outputDomain === 'all' || p.domain === Number(ui.outputDomain));
  const hasKey = !!(aiConfig.apiKey && aiConfig.apiKey.trim());
  const isOnline = navigator.onLine !== false;
  const promptHist = (!ui.outputCustomMode && progress.outputHistory[prompt.id]) ? progress.outputHistory[prompt.id] : [];
  const speechSupported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  return `
    <div class="grid-lessons fade-in">
      <!-- Left: Prompt Picker -->
      <aside class="${ui.mobileOutputDetail ? 'hide-mobile' : ''}">
        <div class="card p-4 stack-3">
          <div class="row-between">
            <h2 class="t-sm bold" style="margin:0;">アウトプット道場 (${OUTPUT_PROMPTS.length}題)</h2>
            <span class="t-xs bold text-primary tabular">合格 ${getOutputClearedCount()}/${OUTPUT_PROMPTS.length}</span>
          </div>

          <button type="button" onclick="openCustomOutput()" class="btn btn-sm btn-full ${ui.outputCustomMode ? 'btn-primary' : 'btn-outline'}">
            ＋ 自由テーマでAIに添削してもらう
          </button>

          <div class="pill-row">
            <button type="button" onclick="setOutputDomain('all')" class="pill ${ui.outputDomain === 'all' ? 'active' : ''}">すべて</button>
            ${DOMAINS.map(d => `
              <button type="button" onclick="setOutputDomain('${d.id}')" class="pill ${String(ui.outputDomain) === String(d.id) ? 'active' : ''}">${d.code}</button>
            `).join('')}
          </div>

          <div class="stack-2">
            ${filteredList.map(p => {
              const best = getOutputBestScore(p.id);
              const cleared = best !== null && best >= 75;
              const active = !ui.outputCustomMode && p.id === prompt.id;
              return `
                <button type="button" onclick="selectOutputPrompt('${p.id}')" class="lesson-item ${active ? 'active' : ''}">
                  <span class="step-circle ${cleared ? 'done' : 'soft-muted'}">${cleared ? '✓' : p.id.replace('O', '')}</span>
                  <div style="flex:1; min-width:0;">
                    <div class="row-between t-xs muted">
                      <span>D${p.domain} • ${p.level}</span>
                      ${best !== null ? `<span class="bold ${cleared ? 'text-success' : 'text-warning'} tabular">${best}点</span>` : ''}
                    </div>
                    <div class="t-xs bold ${active ? 'text-primary' : ''}" style="line-height:1.4; margin-top:2px;">${p.title}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </aside>

      <!-- Right: Workspace & AI Grader -->
      <section class="stack-4 ${ui.mobileOutputDetail ? '' : 'hide-mobile'}">
        <button type="button" onclick="closeMobileOutput()" class="btn btn-outline btn-sm only-mobile">← お題一覧へ戻る</button>

        <!-- AI Status Strip -->
        <div class="card p-3 row-between">
          <div class="row-wrap t-xs">
            <span class="badge ${hasKey ? 'soft-success' : 'soft-warning'}">
              ${hasKey ? `🤖 AI採点ON (${escapeHtml(aiConfig.model || aiConfig.provider)})` : 'AI未設定（オフライン採点・プロンプトコピー利用可）'}
            </span>
            ${!isOnline ? '<span class="badge soft-error">オフライン</span>' : ''}
          </div>
          <button type="button" onclick="openAiModal()" class="btn btn-outline btn-sm">
            ${hasKey ? 'AI設定変更' : 'AIキーを設定（任意）'}
          </button>
        </div>

        <!-- Prompt Card -->
        <div class="card p-5 stack-4">
          ${ui.outputCustomMode ? `
            <div class="stack-2">
              <span class="badge soft-primary">自由テーマモード</span>
              <label for="custom-topic-input" class="t-xs bold muted">説明したいAWSのテーマを入力</label>
              <input id="custom-topic-input" type="text" class="input" value="${escapeHtml(ui.outputCustomTopic)}" oninput="ui.outputCustomTopic = this.value" placeholder="例：Amazon RDSとDynamoDBの違いと使い分け" />
            </div>
          ` : `
            <div class="stack-2">
              <div class="row-wrap">
                ${getDomainBadge(prompt.domain)}
                <span class="badge soft-warning">${prompt.level}</span>
              </div>
              <h2 class="t-lg extrabold" style="margin:2px 0 0;">${prompt.title}</h2>
              <div class="callout callout-primary t-sm">${prompt.scenario}</div>
            </div>
          `}

          <!-- Answer Textarea -->
          <div class="stack-2">
            <div class="row-between">
              <label for="output-textarea" class="t-xs bold muted">あなたの言葉で説明してみよう（箇条書きでもOK）</label>
              <div class="row">
                ${speechSupported ? `
                  <button type="button" onclick="toggleVoiceInput()" class="btn btn-sm ${ui.outputListening ? 'btn-danger' : 'btn-outline'}">
                    ${ui.outputListening ? '⏹ 録音停止' : '🎤 音声入力'}
                  </button>
                ` : ''}
                <span id="output-char-count" class="t-xs muted tabular">${ui.outputDraft.length}文字</span>
              </div>
            </div>
            <textarea id="output-textarea" class="textarea" oninput="onOutputDraftInput(this.value)" placeholder="例：AWSクラウドを使うメリットは大きく3つあります。まず1つ目は…&#10;（※iPhoneキーボード右下のマイクボタンから音声入力も便利です）">${escapeHtml(ui.outputDraft)}</textarea>
          </div>

          <!-- Action Buttons (3-Way Hybrid Grading) -->
          <div class="row-wrap">
            <button type="button" onclick="runAiGrading()" ${ui.outputGrading ? 'disabled' : ''} class="btn btn-primary" style="flex:1; min-width:170px;">
              ${ui.outputGrading ? '<span class="spinner"></span> AIが採点中...' : '🤖 AIに採点してもらう'}
            </button>
            ${!ui.outputCustomMode ? `
              <button type="button" onclick="runOfflineGrading()" class="btn btn-outline" style="flex:1; min-width:150px;">
                ⚡ オフライン即時採点
              </button>
            ` : ''}
            <button type="button" onclick="copyGradingPrompt()" class="btn btn-outline btn-sm">
              📋 外部AI用コピー
            </button>
          </div>

          <!-- Secondary toggles -->
          <div class="row-between t-xs" style="padding-top:4px; border-top:1px solid var(--border);">
            <div class="row-wrap">
              <button type="button" onclick="toggleOutputHint()" class="bold text-primary">
                ${ui.outputShowHint ? 'ヒントを隠す' : '💡 構成ヒントを見る'}
              </button>
              ${!ui.outputCustomMode ? `
                <button type="button" onclick="toggleOutputModel()" class="bold text-primary">
                  ${ui.outputShowModel ? '模範解答を隠す' : '📖 模範アウトプット例を見る'}
                </button>
              ` : ''}
            </div>
            <button type="button" onclick="clearOutputDraft()" class="muted">入力をクリア</button>
          </div>

          ${ui.outputShowHint ? `<div class="callout callout-warning t-xs"><strong>ヒント：</strong>${prompt.hint}</div>` : ''}
          ${ui.outputShowModel && prompt.modelAnswer ? `
            <div class="subcard p-4 stack-2">
              <div class="t-xs bold text-primary">模範アウトプット例</div>
              <div class="t-sm">${prompt.modelAnswer}</div>
            </div>
          ` : ''}

          ${ui.outputToast ? `<div class="callout callout-success t-xs bold">${escapeHtml(ui.outputToast)}</div>` : ''}
          ${ui.outputError ? `<div class="callout callout-error t-xs bold">${escapeHtml(ui.outputError)}</div>` : ''}
        </div>

        <!-- Latest Grading Report -->
        ${renderOutputResultCard(ui.outputLastResult)}

        <!-- Past Attempts for this Prompt -->
        ${promptHist.length > 0 ? `
          <div class="card p-4 stack-3">
            <h3 class="t-sm bold" style="margin:0;">このお題の採点履歴（直近${Math.min(5, promptHist.length)}件）</h3>
            <div class="stack-2">
              ${promptHist.slice().reverse().slice(0, 5).map(h => `
                <div class="subcard p-3 stack-2 t-xs">
                  <div class="row-between">
                    <div class="row">
                      <span class="badge ${h.mode === 'ai' ? 'soft-primary' : 'soft-muted'}">${h.mode === 'ai' ? 'AI採点' : 'オフライン'}</span>
                      <span class="muted">${h.date}</span>
                    </div>
                    <strong class="tabular ${h.score >= 80 ? 'text-success' : 'text-warning'}">${h.score}点（${escapeHtml(h.verdict || '')}）</strong>
                  </div>
                  <div class="muted" style="white-space:pre-wrap;">${escapeHtml(h.answer.slice(0, 140))}${h.answer.length > 140 ? '…' : ''}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </section>
    </div>
  `;
}

function buildLlmPromptText(prompt, userAnswer) {
  const rubricLines = prompt.rubric && prompt.rubric.length
    ? prompt.rubric.map((r, i) => `${i + 1}. ${r.label}`).join('\n')
    : 'AWS CLF-C02（2026年最新シラバス）の公式知識としての正確さ・分かりやすさ・重要キーワードの網羅性';
  return `あなたはAWS Certified Cloud Practitioner（CLF-C02・2026年最新シラバス対応、サポートプランはBasic / AWS Business Support+ / AWS Enterprise Support / AWS Unified Operationsの4体系）の専門講師です。
受験者の自由記述アウトプットを、優しく的確に採点・添削してください。

【お題】
${prompt.title}
${prompt.scenario}

【重要評価ポイント】
${rubricLines}

【参考模範解答】
${prompt.modelAnswer || '（自由テーマのためAWS公式仕様に基づき評価）'}

【受験者の回答】
${userAnswer}

必ず以下のJSON形式のみで出力してください（余計な前置きやマークダウン記号は不要）：
{
  "score": 0から100の整数,
  "verdict": "合格レベル" または "あと一歩" または "要復習",
  "summary": "全体評価のコメント（2〜3文・日本語）",
  "strengths": ["理解できている具体的なポイント1", "ポイント2"],
  "improvements": ["抜け漏れや誤解・試験のひっかけ注意点1", "注意点2"],
  "improvedAnswer": "受験者の文章を活かして合格レベルに磨き上げた模範アウトプット例（3〜5文）",
  "followUpQuestion": "理解を一段深めるための追加ミニ質問（1文）"
}`;
}

function parseJsonFromLlmText(text) {
  const trimmed = String(text || '').trim();
  try { return JSON.parse(trimmed); } catch (e) {}
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) {
    try { return JSON.parse(fenced[1].trim()); } catch (e) {}
  }
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
  }
  throw new Error('AIの応答をJSONとして解析できませんでした。もう一度お試しください。');
}

async function callLlmApi(promptText, cfg = aiConfig) {
  const key = (cfg.apiKey || '').trim();
  if (!key) throw new Error('APIキーが設定されていません。');

  if (cfg.provider === 'gemini') {
    const model = (cfg.model || 'gemini-2.5-flash').trim();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: promptText }] }],
        generationConfig: {
          temperature: 0.3,
          responseMimeType: 'application/json'
        }
      })
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(data?.error?.message || `Gemini APIエラー (HTTP ${resp.status})`);
    }
    const outText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!outText) throw new Error('Geminiからの応答が空でした。');
    return outText;
  }

  // OpenAI or OpenAI-compatible custom endpoint
  const endpoint = cfg.provider === 'custom'
    ? (cfg.customUrl || '').trim()
    : 'https://api.openai.com/v1/chat/completions';
  if (!endpoint) throw new Error('カスタムAPIのエンドポイントURLを入力してください。');
  const model = (cfg.model || 'gpt-6.2-sol').trim();

  const makeReq = async (opts) => {
    const body = {
      model,
      messages: [
        { role: 'system', content: 'You are an expert AWS CLF-C02 instructor. Always reply in valid Japanese JSON.' },
        { role: 'user', content: promptText }
      ]
    };
    if (opts.temp) body.temperature = 0.3;
    if (opts.json) body.response_format = { type: 'json_object' };
    return fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`
      },
      body: JSON.stringify(body)
    });
  };

  let resp = await makeReq({ temp: true, json: true });
  if (!resp.ok && resp.status === 400) {
    resp = await makeReq({ temp: false, json: true });
  }
  if (!resp.ok && resp.status === 400) {
    resp = await makeReq({ temp: false, json: false });
  }
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    throw new Error(data?.error?.message || `APIエラー (HTTP ${resp.status})`);
  }
  const outText = data?.choices?.[0]?.message?.content;
  if (!outText) throw new Error('LLMからの応答が空でした。');
  return outText;
}

async function runAiGrading() {
  ui.outputError = '';
  ui.outputToast = '';
  const answer = ui.outputDraft.trim();
  if (answer.length < 10) {
    ui.outputError = '採点するには、まず10文字以上で自分の説明を入力してください。';
    render();
    return;
  }
  if (ui.outputCustomMode && !ui.outputCustomTopic.trim()) {
    ui.outputError = '自由テーマの名前を入力してください（例：S3とEBSの違い）。';
    render();
    return;
  }
  if (!aiConfig.apiKey || !aiConfig.apiKey.trim()) {
    openAiModal('AI採点を使うにはAPIキーを設定してください（未設定でも「オフライン即時採点」や「外部AI用コピー」が使えます）。');
    return;
  }
  if (navigator.onLine === false) {
    ui.outputError = '現在オフラインです。地下鉄など電波がない場所では「⚡ オフライン即時採点」をご利用ください。';
    render();
    return;
  }

  const prompt = getActiveOutputPrompt();
  ui.outputGrading = true;
  render();

  try {
    const promptText = buildLlmPromptText(prompt, answer);
    const raw = await callLlmApi(promptText);
    const parsed = parseJsonFromLlmText(raw);
    const score = Math.min(100, Math.max(0, Math.round(Number(parsed.score) || 0)));
    const now = new Date();
    const dateStr = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const record = {
      date: dateStr,
      answer,
      mode: 'ai',
      score,
      verdict: parsed.verdict || (score >= 80 ? '合格レベル' : score >= 60 ? 'あと一歩' : '要復習'),
      summary: parsed.summary || '',
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
      improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
      improvedAnswer: parsed.improvedAnswer || '',
      followUpQuestion: parsed.followUpQuestion || ''
    };

    ui.outputLastResult = record;
    if (!ui.outputCustomMode) {
      if (!progress.outputHistory[prompt.id]) progress.outputHistory[prompt.id] = [];
      progress.outputHistory[prompt.id].push(record);
      saveProgress();
    }
  } catch (err) {
    ui.outputError = `AI採点に失敗しました：${err.message}`;
  } finally {
    ui.outputGrading = false;
    render();
  }
}

function runOfflineGrading() {
  ui.outputError = '';
  ui.outputToast = '';
  const answer = ui.outputDraft.trim();
  if (answer.length < 10) {
    ui.outputError = '採点するには、まず10文字以上で自分の説明を入力してください。';
    render();
    return;
  }
  const prompt = getActiveOutputPrompt();
  const normalized = answer.toLowerCase();
  const matched = [];
  const missed = [];
  (prompt.rubric || []).forEach(r => {
    const hit = r.terms.some(t => normalized.includes(t.toLowerCase()));
    if (hit) matched.push(r.label);
    else missed.push(r.label);
  });
  const total = matched.length + missed.length;
  const ratio = total > 0 ? matched.length / total : 0;
  // Combine rubric coverage (85%) + explanation length bonus (15%)
  const lenBonus = Math.min(15, Math.round((answer.length / 120) * 15));
  const score = Math.min(100, Math.round(ratio * 85) + lenBonus);
  const verdict = score >= 80 ? '合格レベル' : score >= 60 ? 'あと一歩' : '要復習';
  const now = new Date();
  const dateStr = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const record = {
    date: dateStr,
    answer,
    mode: 'offline',
    score,
    verdict,
    summary: missed.length === 0
      ? 'すべての重要キーワードをしっかり押さえています！模範解答と比べて表現を磨きましょう。'
      : `重要ポイント ${total} 項目中 ${matched.length} 項目に触れられました。未言及のポイントを足してもう一度書いてみると記憶が定着します！`,
    matched,
    missed
  };

  ui.outputLastResult = record;
  ui.outputShowModel = true;
  if (!progress.outputHistory[prompt.id]) progress.outputHistory[prompt.id] = [];
  progress.outputHistory[prompt.id].push(record);
  saveProgress();
  render();
}

async function copyGradingPrompt() {
  ui.outputError = '';
  ui.outputToast = '';
  const answer = ui.outputDraft.trim();
  if (answer.length < 5) {
    ui.outputError = 'コピーする前に回答を少しでも入力してください。';
    render();
    return;
  }
  const prompt = getActiveOutputPrompt();
  const rubricLines = prompt.rubric && prompt.rubric.length
    ? prompt.rubric.map((r, i) => `・${r.label}`).join('\n')
    : 'AWS CLF-C02最新仕様の正確さ・分かりやすさ';
  const text = `AWSクラウドプラクティショナー（CLF-C02・2026年最新）の講師として、以下の私の自由記述アウトプットを100点満点で採点し、①良い点 ②抜け漏れ・誤解 ③合格レベルの改善例 ④追加のミニ質問1問 を教えてください。

【お題】${prompt.title}
${prompt.scenario}

【意識すべき観点】
${rubricLines}

【私の回答】
${answer}`;

  try {
    await navigator.clipboard.writeText(text);
    ui.outputToast = '採点用プロンプトをコピーしました！普段使っているChatGPT / Gemini / Claudeにそのまま貼り付けてください。';
  } catch (e) {
    ui.outputError = 'クリップボードへのコピーに失敗しました。';
  }
  render();
}

// Speech Recognition for commute voice output
let speechRec = null;
function toggleVoiceInput() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  if (ui.outputListening && speechRec) {
    speechRec.stop();
    ui.outputListening = false;
    render();
    return;
  }
  speechRec = new SR();
  speechRec.lang = 'ja-JP';
  speechRec.interimResults = false;
  speechRec.continuous = true;
  speechRec.onresult = (e) => {
    let added = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) added += e.results[i][0].transcript;
    }
    if (added) {
      ui.outputDraft = (ui.outputDraft ? ui.outputDraft + ' ' : '') + added;
      const ta = document.getElementById('output-textarea');
      if (ta) ta.value = ui.outputDraft;
      const cnt = document.getElementById('output-char-count');
      if (cnt) cnt.textContent = `${ui.outputDraft.length}文字`;
    }
  };
  speechRec.onerror = () => {
    ui.outputListening = false;
    render();
  };
  speechRec.onend = () => {
    ui.outputListening = false;
    render();
  };
  ui.outputListening = true;
  speechRec.start();
  render();
}

// =========================================================================
// 7. MOCK EXAM VIEW
// =========================================================================
function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderExamScoreChart() {
  const hist = progress.examHistory.slice(-8);
  if (hist.length === 0) return '';
  const w = 520, h = 150, padL = 42, padR = 20, padT = 18, padB = 28;
  const plotW = w - padL - padR, plotH = h - padT - padB;
  const yFor = sc => padT + plotH - ((sc - 100) / 900) * plotH;
  const xFor = i => hist.length === 1 ? padL + plotW / 2 : padL + (i / (hist.length - 1)) * plotW;
  const pts = hist.map((e, i) => `${xFor(i).toFixed(1)},${yFor(e.score).toFixed(1)}`).join(' ');

  return `
    <div class="card p-5 stack-3">
      <div class="row-between">
        <h3 class="t-sm bold" style="margin:0;">模擬試験スコア推移（直近${hist.length}回）</h3>
        <span class="t-xs muted">点線＝合格ライン 700点</span>
      </div>
      <div style="overflow-x:auto;">
        <svg viewBox="0 0 ${w} ${h}" style="width:100%; min-width:340px; height:auto;" role="img" aria-label="模擬試験スコア推移">
          ${[1000, 700, 400].map(v => `
            <line x1="${padL}" y1="${yFor(v)}" x2="${w - padR}" y2="${yFor(v)}" stroke="${v === 700 ? 'var(--success)' : 'var(--border)'}" stroke-width="${v === 700 ? 1.5 : 1}" stroke-dasharray="${v === 700 ? '5 4' : ''}"/>
            <text x="4" y="${yFor(v) + 4}" fill="${v === 700 ? 'var(--success)' : 'var(--text-muted)'}" font-size="12" font-weight="${v === 700 ? '700' : '400'}">${v}</text>
          `).join('')}
          ${hist.length > 1 ? `<polyline fill="none" stroke="var(--primary)" stroke-width="2.5" points="${pts}" />` : ''}
          ${hist.map((e, i) => `
            <circle cx="${xFor(i)}" cy="${yFor(e.score)}" r="5" fill="${e.passed ? 'var(--success)' : 'var(--warning)'}" stroke="var(--surface)" stroke-width="2"/>
            <text x="${xFor(i)}" y="${Math.max(14, yFor(e.score) - 9)}" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">${e.score}</text>
            <text x="${xFor(i)}" y="${h - 6}" text-anchor="middle" fill="var(--text-muted)" font-size="12">#${progress.examHistory.length - hist.length + i + 1}</text>
          `).join('')}
        </svg>
      </div>
    </div>
  `;
}

function renderExam() {
  if (ui.examState === 'lobby') {
    return `
      <div class="medium stack-4 fade-in">
        <div class="card p-5 stack-4">
          <div>
            <h2 class="t-lg bold" style="margin:0;">本番形式・CLF-C02 模擬試験</h2>
            <p class="t-xs muted" style="margin:4px 0 0;">公式配点比率（D1:24% / D2:30% / D3:34% / D4:12%）で自動出題。タイマー・見直しフラグ・100〜1000点換算スコア付き。</p>
          </div>
          <div class="grid-2">
            <div class="subcard p-4 stack-3" style="display:flex; flex-direction:column; justify-content:space-between;">
              <div class="stack-2">
                <span class="badge soft-primary">通勤サクッと版</span>
                <h3 class="t-base bold" style="margin:0;">ハーフ模擬試験（30問 / 40分）</h3>
                <p class="t-xs muted" style="margin:0;">D1:7 / D2:9 / D3:10 / D4:4 の計30問。電車の移動時間でも実力チェックできます。</p>
              </div>
              <button type="button" onclick="startExam('half')" class="btn btn-outline btn-full">ハーフ模試（30問）を開始</button>
            </div>
            <div class="subcard p-4 stack-3" style="display:flex; flex-direction:column; justify-content:space-between; border-color:var(--primary);">
              <div class="stack-2">
                <span class="badge soft-success">本番完全再現</span>
                <h3 class="t-base bold" style="margin:0;">フル本番模擬試験（65問 / 90分）</h3>
                <p class="t-xs muted" style="margin:0;">本番CLF-C02と同じ65問・90分（D1:16 / D2:19 / D3:22 / D4:8）。受験前の総仕上げに最適。</p>
              </div>
              <button type="button" onclick="startExam('full')" class="btn btn-primary btn-full">フル模試（65問）を開始 →</button>
            </div>
          </div>
        </div>

        ${renderExamScoreChart()}

        ${progress.examHistory.length > 0 ? `
          <div class="card p-5 stack-3">
            <h3 class="t-sm bold" style="margin:0;">受験履歴</h3>
            <div class="table-wrap desktop-table">
              <table>
                <thead><tr><th>日時</th><th>モード</th><th>換算スコア</th><th>正答数</th><th>判定</th></tr></thead>
                <tbody>
                  ${progress.examHistory.slice().reverse().slice(0, 10).map(e => `
                    <tr>
                      <td style="white-space:nowrap;">${e.date}</td>
                      <td style="white-space:nowrap;">${e.mode === 'full' ? 'フル(65)' : 'ハーフ(30)'}</td>
                      <td class="bold tabular">${e.score}/1000</td>
                      <td class="tabular">${e.correct}/${e.total} (${Math.round((e.correct / e.total) * 100)}%)</td>
                      <td><span class="badge ${e.passed ? 'soft-success' : 'soft-error'}">${e.passed ? '合格' : '不合格'}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <div class="m-table-cards">
              ${progress.examHistory.slice().reverse().slice(0, 10).map(e => `
                <div class="m-row-card">
                  <div class="row-between">
                    <div class="t-xs muted">${e.date} • ${e.mode === 'full' ? 'フル(65問)' : 'ハーフ(30問)'}</div>
                    <span class="badge ${e.passed ? 'soft-success' : 'soft-error'}">${e.passed ? '合格' : '不合格'}</span>
                  </div>
                  <div class="row-between">
                    <strong class="t-lg tabular">${e.score} <span class="t-xs muted">/ 1000</span></strong>
                    <span class="t-xs muted tabular">正答 ${e.correct}/${e.total} (${Math.round((e.correct / e.total) * 100)}%)</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  if (ui.examState === 'running') {
    const q = ui.examQuestions[ui.examIndex];
    const chosen = ui.examAnswers[ui.examIndex] || [];
    const isFlagged = !!ui.examFlags[ui.examIndex];
    const answeredCount = Object.keys(ui.examAnswers).filter(k => (ui.examAnswers[k] || []).length > 0).length;
    const flaggedCount = Object.keys(ui.examFlags).filter(k => ui.examFlags[k]).length;

    return `
      <div class="grid-exam fade-in">
        <div class="stack-4">
          <div class="card p-3 row-between">
            <div class="row">
              <strong class="t-sm tabular">問 ${ui.examIndex + 1}/${ui.examQuestions.length}</strong>
              <span class="t-xs muted">解答済 ${answeredCount}</span>
            </div>
            <div class="row">
              <span id="exam-timer-display" class="badge mono tabular ${ui.examRemainingSec < 300 ? 'soft-error' : 'soft-primary'}">
                残り ${formatTimer(ui.examRemainingSec)}
              </span>
              <button type="button" onclick="confirmSubmitExam()" class="btn btn-primary btn-sm">提出・採点</button>
            </div>
          </div>

          <div class="card p-5 stack-4">
            <div class="row-between">
              <div class="row-wrap">
                ${getDomainBadge(q.domain)}
                ${q.multi ? '<span class="badge soft-warning">2つ選択</span>' : '<span class="t-xs muted">1つ選択</span>'}
              </div>
              <button type="button" onclick="toggleExamFlag(${ui.examIndex})" class="btn btn-sm ${isFlagged ? 'soft-warning' : 'btn-outline'}">
                ${isFlagged ? '⚑ 見直し済' : '⚐ あとで見直す'}
              </button>
            </div>

            <div class="t-base bold" style="line-height:1.65;">${q.q}</div>

            <div class="stack-2">
              ${q.options.map((opt, oi) => {
                const sel = chosen.includes(oi);
                return `
                  <button type="button" onclick="selectExamOption(${oi})" class="option-card ${sel ? 'option-selected' : ''}">
                    <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                    <span>${opt}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <div class="row-between" style="padding-top:12px; border-top:1px solid var(--border);">
              <button type="button" onclick="jumpExam(${ui.examIndex - 1})" ${ui.examIndex === 0 ? 'disabled' : ''} class="btn btn-outline btn-sm">← 前へ</button>
              ${ui.examIndex + 1 < ui.examQuestions.length
                ? `<button type="button" onclick="jumpExam(${ui.examIndex + 1})" class="btn btn-primary btn-sm">次へ →</button>`
                : `<button type="button" onclick="confirmSubmitExam()" class="btn btn-success btn-sm">全問終了・採点 ✓</button>`}
            </div>
          </div>
        </div>

        <aside class="card p-4 stack-3" style="height:fit-content;">
          <button type="button" onclick="toggleExamNav()" class="exam-nav-toggle">
            <span>問題一覧（解答 ${answeredCount}/${ui.examQuestions.length}${flaggedCount ? ` ・ ⚑${flaggedCount}` : ''}）</span>
            <span>${ui.examNavOpen ? '▲ 閉じる' : '▼ 開く'}</span>
          </button>
          <div class="exam-nav-body stack-3" style="display:${ui.examNavOpen ? 'block' : 'none'};">
            <div class="row-between">
              <strong class="t-xs">問題ナビゲーター</strong>
              <button type="button" onclick="abortExam()" class="t-xs bold text-error">中止</button>
            </div>
            <div class="nav-grid">
              ${ui.examQuestions.map((_, i) => {
                const ans = (ui.examAnswers[i] || []).length > 0;
                const flg = !!ui.examFlags[i];
                const cur = i === ui.examIndex;
                let cls = '';
                if (ans) cls = 'answered';
                if (flg) cls = 'flagged';
                if (cur) cls = 'current';
                return `<button type="button" onclick="jumpExam(${i})" class="nav-cell ${cls}">${i + 1}${flg ? '⚑' : ''}</button>`;
              }).join('')}
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  // Exam Result
  const res = ui.examResult;
  const reviewItems = ui.examQuestions.map((q, i) => {
    const chosen = ui.examAnswers[i] || [];
    return { i, q, chosen, ok: arraysEqualSorted(chosen, q.answer), flagged: !!ui.examFlags[i] };
  }).filter(item => {
    if (ui.examReviewFilter === 'wrong') return !item.ok;
    if (ui.examReviewFilter === 'flagged') return item.flagged;
    return true;
  });

  return `
    <div class="medium stack-4 fade-in">
      <div class="card p-6 text-center stack-3" style="border-color:${res.passed ? 'var(--success)' : 'var(--warning)'};">
        <div><span class="badge ${res.passed ? 'soft-success' : 'soft-error'}">${res.passed ? 'PASS（合格基準達成！）' : 'NOT YET（あと一歩！）'}</span></div>
        <div class="t-3xl extrabold tabular">${res.score}<span class="t-base muted"> / 1000点</span></div>
        <div class="t-xs muted">正答数：${res.correct}/${res.total} 問（${Math.round((res.correct / res.total) * 100)}%）• 合格ライン 700点</div>
        <div class="row-wrap" style="justify-content:center;">
          <button type="button" onclick="returnExamLobby()" class="btn btn-primary btn-sm">模試トップへ</button>
          <button type="button" onclick="startQuickWrongDrill()" class="btn btn-outline btn-sm">間違えた問題を復習</button>
        </div>
      </div>

      <div class="card p-5 stack-3">
        <h3 class="t-sm bold" style="margin:0;">ドメイン別スコア分析</h3>
        <div class="grid-2">
          ${DOMAINS.map(d => {
            const da = res.domainAcc[d.id] || { correct: 0, total: 0 };
            const pct = da.total > 0 ? Math.round((da.correct / da.total) * 100) : 0;
            return `
              <div class="subcard p-3 stack-2">
                <div class="row-between t-xs">
                  <strong>${d.code}：${d.name}</strong>
                  <strong class="tabular ${pct >= 70 ? 'text-success' : 'text-error'}">${da.correct}/${da.total} (${pct}%)</strong>
                </div>
                <div class="progress-track progress-track-sm">
                  <div class="progress-fill" style="width:${pct}%; background:${pct >= 70 ? 'var(--success)' : 'var(--warning)'};"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card p-5 stack-4">
        <div class="row-between">
          <h3 class="t-sm bold" style="margin:0;">全問レビュー＆解説</h3>
          <div class="segmented">
            ${[
              { id: 'all', label: `すべて(${res.total})` },
              { id: 'wrong', label: `不正解(${res.total - res.correct})` },
              { id: 'flagged', label: 'フラグ' }
            ].map(f => `
              <button type="button" onclick="setExamReviewFilter('${f.id}')" class="${ui.examReviewFilter === f.id ? 'active' : ''}">${f.label}</button>
            `).join('')}
          </div>
        </div>
        <div class="stack-3">
          ${reviewItems.length === 0 ? '<div class="text-center t-xs muted p-4">該当する問題はありません。</div>' : reviewItems.map(item => `
            <div class="subcard p-4 stack-2 t-xs">
              <div class="row-between">
                <div class="row">
                  <span class="badge ${item.ok ? 'soft-success' : 'soft-error'}">${item.ok ? '正解' : '不正解'}</span>
                  <strong>問 ${item.i + 1}</strong>
                  <span class="muted">D${item.q.domain}</span>
                </div>
                <span class="bold text-primary">${item.q.keyword}</span>
              </div>
              <div class="t-sm bold">${item.q.q}</div>
              <div><span class="muted">あなたの解答：</span><strong>${item.chosen.length ? item.chosen.map(c => String.fromCharCode(65 + c) + '. ' + item.q.options[c]).join(' / ') : '未解答'}</strong></div>
              <div><span class="muted">正解：</span><strong class="text-success">${item.q.answer.map(a => String.fromCharCode(65 + a) + '. ' + item.q.options[a]).join(' / ')}</strong></div>
              <div class="muted" style="padding-top:6px; border-top:1px solid var(--border);">${item.q.explain}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function toggleExamNav() {
  ui.examNavOpen = !ui.examNavOpen;
  render();
}

// =========================================================================
// 8. MAIN RENDER & ACTIONS
// =========================================================================
function getActiveMobileGroup(tab) {
  if (tab === 'lessons' || tab === 'services') return 'learn';
  if (tab === 'drill' || tab === 'flashcards') return 'practice';
  return tab;
}

function render() {
  const main = document.getElementById('app-main');
  if (!main) return;
  const activeGroup = getActiveMobileGroup(ui.tab);
  document.querySelectorAll('.top-nav button[data-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === ui.tab);
  });
  document.querySelectorAll('.bottom-nav button[data-group]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.group === activeGroup);
  });
  const subnav = renderMobileSubnav();
  let bodyHtml = '';
  if (ui.tab === 'roadmap') bodyHtml = renderRoadmap();
  else if (ui.tab === 'lessons') bodyHtml = renderLessons();
  else if (ui.tab === 'services') bodyHtml = renderServices();
  else if (ui.tab === 'flashcards') bodyHtml = renderFlashcards();
  else if (ui.tab === 'drill') bodyHtml = renderDrill();
  else if (ui.tab === 'output') bodyHtml = renderOutputDojo();
  else if (ui.tab === 'exam') bodyHtml = renderExam();
  main.innerHTML = subnav + bodyHtml;
  updateHeaderScore();
}

function switchTab(tab) {
  ui.tab = tab;
  render();
  window.scrollTo(0, 0);
}

// Lessons actions
function goToLesson(id) { ui.selectedLessonId = id; ui.mobileLessonDetail = true; ui.tab = 'lessons'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function openDomainLesson(dId) { const first = LESSONS.find(l => l.domain === dId); if (first) goToLesson(first.id); }
function selectLesson(id) { ui.selectedLessonId = id; ui.mobileLessonDetail = true; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function closeMobileLesson() { ui.mobileLessonDetail = false; render(); }
function setSharedModelMode(m) { ui.sharedModelMode = m; render(); }
function toggleLessonDone(id) {
  const idx = progress.completedLessons.indexOf(id);
  if (idx >= 0) progress.completedLessons.splice(idx, 1);
  else progress.completedLessons.push(id);
  saveProgress(); render();
}
function completeAndNext(id, nextId) {
  if (!progress.completedLessons.includes(id)) { progress.completedLessons.push(id); saveProgress(); }
  if (nextId) selectLesson(nextId); else render();
}
function answerMiniQuiz(lId, qi, oi) { ui.miniQuizSelections[`${lId}-${qi}`] = oi; render(); }

// Services actions
function setServiceSubTab(s) { ui.serviceSubTab = s; render(); }
function setServiceCategory(c) { ui.serviceCategory = c; render(); }
function onServiceSearch(v) {
  ui.serviceQuery = v;
  render();
  const inp = document.getElementById('service-search-input');
  if (inp) { inp.focus(); inp.setSelectionRange(v.length, v.length); }
}

// Flashcard actions
function setFcDomain(v) { ui.fcDomain = v; ui.fcIndex = 0; ui.fcFlipped = false; render(); }
function setFcFilter(v) { ui.fcFilter = v; ui.fcIndex = 0; ui.fcFlipped = false; render(); }
function resetFcFilters() { ui.fcDomain = 'all'; ui.fcFilter = 'all'; ui.fcIndex = 0; ui.fcFlipped = false; render(); }
function flipFlashcard() { ui.fcFlipped = !ui.fcFlipped; render(); }
function moveFlashcard(d) { if (!ui.fcDeck.length) return; ui.fcIndex = (ui.fcIndex + d + ui.fcDeck.length) % ui.fcDeck.length; ui.fcFlipped = false; render(); }
function shuffleFlashcards() { if (!ui.fcDeck.length) return; ui.fcIndex = Math.floor(Math.random() * ui.fcDeck.length); ui.fcFlipped = false; render(); }
function rateFlashcard(id, r) {
  progress.flashcards[id] = r; saveProgress(); ui.fcFlipped = false;
  if (ui.fcFilter === 'all') ui.fcIndex = (ui.fcIndex + 1) % Math.max(1, ui.fcDeck.length);
  render();
}

// Drill actions
function setDrillDomain(v) { ui.drillDomain = v; render(); }
function setDrillFilter(v) { ui.drillFilter = v; render(); }
function setDrillCount(n) { ui.drillCount = n; render(); }
function startDomainDrill(dId) { ui.drillDomain = String(dId); ui.drillFilter = 'all'; ui.drillCount = 10; ui.tab = 'drill'; startDrill(); }
function startQuickWrongDrill() {
  ui.drillDomain = 'all'; ui.drillFilter = 'wrong'; ui.drillCount = 999; ui.tab = 'drill';
  if (getFilteredDrillQuestions().length === 0) { ui.drillFilter = 'all'; ui.drillMode = 'setup'; render(); return; }
  startDrill();
}
function startDrill() {
  const pool = shuffleArray(getFilteredDrillQuestions());
  if (!pool.length) return;
  ui.drillQueue = ui.drillCount === 999 ? pool : pool.slice(0, ui.drillCount);
  ui.drillIndex = 0; ui.drillSelected = []; ui.drillChecked = false; ui.drillSessionResults = []; ui.drillMode = 'running';
  render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function selectDrillOption(oi) {
  const q = ui.drillQueue[ui.drillIndex];
  if (q.multi) {
    const idx = ui.drillSelected.indexOf(oi);
    if (idx >= 0) ui.drillSelected.splice(idx, 1);
    else if (ui.drillSelected.length < q.answer.length) ui.drillSelected.push(oi);
  } else ui.drillSelected = [oi];
  render();
}
function checkDrillAnswer() {
  const q = ui.drillQueue[ui.drillIndex];
  const ok = arraysEqualSorted(ui.drillSelected, q.answer);
  const st = progress.questionStats[q.id] || { attempts: 0, correct: 0, lastWrong: false };
  st.attempts++; if (ok) st.correct++; st.lastWrong = !ok;
  progress.questionStats[q.id] = st; saveProgress();
  ui.drillChecked = true; ui.drillSessionResults.push({ q, correct: ok });
  render();
}
function nextDrillQuestion() {
  if (ui.drillIndex + 1 < ui.drillQueue.length) { ui.drillIndex++; ui.drillSelected = []; ui.drillChecked = false; }
  else ui.drillMode = 'summary';
  render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function retrySessionWrong() {
  const w = ui.drillSessionResults.filter(r => !r.correct).map(r => r.q);
  if (!w.length) return;
  ui.drillQueue = shuffleArray(w); ui.drillIndex = 0; ui.drillSelected = []; ui.drillChecked = false; ui.drillSessionResults = []; ui.drillMode = 'running';
  render();
}
function exitDrill() { ui.drillMode = 'setup'; render(); }
function toggleBookmark(id) {
  const idx = progress.bookmarks.indexOf(id);
  if (idx >= 0) progress.bookmarks.splice(idx, 1); else progress.bookmarks.push(id);
  saveProgress(); render();
}

// Output Dojo actions
function setOutputDomain(v) { ui.outputDomain = v; render(); }
function selectOutputPrompt(id) {
  ui.outputCustomMode = false; ui.outputPromptId = id; ui.mobileOutputDetail = true;
  ui.outputDraft = ''; ui.outputShowHint = false; ui.outputShowModel = false;
  ui.outputError = ''; ui.outputToast = ''; ui.outputLastResult = null;
  render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function openDomainOutput(dId) {
  ui.outputDomain = String(dId);
  const first = OUTPUT_PROMPTS.find(p => p.domain === dId);
  if (first) ui.outputPromptId = first.id;
  ui.outputCustomMode = false; ui.mobileOutputDetail = true; ui.tab = 'output';
  ui.outputDraft = ''; ui.outputLastResult = null; ui.outputError = ''; ui.outputToast = '';
  render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function openCustomOutput() {
  ui.outputCustomMode = true; ui.mobileOutputDetail = true;
  ui.outputDraft = ''; ui.outputLastResult = null; ui.outputError = ''; ui.outputToast = '';
  render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function closeMobileOutput() { ui.mobileOutputDetail = false; render(); }
function onOutputDraftInput(v) {
  ui.outputDraft = v;
  const cnt = document.getElementById('output-char-count');
  if (cnt) cnt.textContent = `${v.length}文字`;
}
function toggleOutputHint() { ui.outputShowHint = !ui.outputShowHint; render(); }
function toggleOutputModel() { ui.outputShowModel = !ui.outputShowModel; render(); }
function clearOutputDraft() { ui.outputDraft = ''; ui.outputError = ''; ui.outputToast = ''; render(); }

// Exam actions
function buildExamQuestions(mode) {
  const counts = mode === 'full' ? { 1: 16, 2: 19, 3: 22, 4: 8 } : { 1: 7, 2: 9, 3: 10, 4: 4 };
  let sel = [];
  DOMAINS.forEach(d => { sel = sel.concat(shuffleArray(QUESTIONS.filter(q => q.domain === d.id)).slice(0, counts[d.id])); });
  return shuffleArray(sel);
}
function stopExamTimer() { if (ui.examTimerId) { clearInterval(ui.examTimerId); ui.examTimerId = null; } }
function startExam(mode) {
  stopExamTimer();
  ui.examMode = mode; ui.examQuestions = buildExamQuestions(mode);
  ui.examAnswers = {}; ui.examFlags = {}; ui.examIndex = 0;
  ui.examRemainingSec = mode === 'full' ? 90 * 60 : 40 * 60;
  ui.examState = 'running'; ui.examResult = null; ui.examReviewFilter = 'all';
  ui.examTimerId = setInterval(() => {
    if (ui.examState !== 'running') { stopExamTimer(); return; }
    ui.examRemainingSec--;
    const el = document.getElementById('exam-timer-display');
    if (el) {
      el.textContent = `残り ${formatTimer(Math.max(0, ui.examRemainingSec))}`;
      if (ui.examRemainingSec < 300) { el.classList.remove('soft-primary'); el.classList.add('soft-error'); }
    }
    if (ui.examRemainingSec <= 0) submitExam();
  }, 1000);
  render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function selectExamOption(oi) {
  const q = ui.examQuestions[ui.examIndex];
  const curr = ui.examAnswers[ui.examIndex] ? [...ui.examAnswers[ui.examIndex]] : [];
  if (q.multi) {
    const idx = curr.indexOf(oi);
    if (idx >= 0) curr.splice(idx, 1); else if (curr.length < q.answer.length) curr.push(oi);
    ui.examAnswers[ui.examIndex] = curr;
  } else ui.examAnswers[ui.examIndex] = [oi];
  render();
}
function toggleExamFlag(idx) { ui.examFlags[idx] = !ui.examFlags[idx]; render(); }
function jumpExam(idx) { if (idx < 0 || idx >= ui.examQuestions.length) return; ui.examIndex = idx; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function confirmSubmitExam() {
  const unans = ui.examQuestions.filter((_, i) => !(ui.examAnswers[i] && ui.examAnswers[i].length > 0)).length;
  if (unans > 0) {
    openConfirmDialog('試験を提出しますか？', `未解答の問題が ${unans} 問あります。このまま採点しますか？`, '採点する', () => submitExam());
    return;
  }
  submitExam();
}
function abortExam() {
  openConfirmDialog('模擬試験を中断しますか？', '今回の解答は保存されずロビーに戻ります。', '中止する', () => { stopExamTimer(); ui.examState = 'lobby'; render(); }, true);
}
function submitExam() {
  stopExamTimer();
  const domainAcc = { 1: { correct: 0, total: 0 }, 2: { correct: 0, total: 0 }, 3: { correct: 0, total: 0 }, 4: { correct: 0, total: 0 } };
  let totalCorrect = 0;
  ui.examQuestions.forEach((q, i) => {
    const ok = arraysEqualSorted(ui.examAnswers[i] || [], q.answer);
    domainAcc[q.domain].total++;
    if (ok) { domainAcc[q.domain].correct++; totalCorrect++; }
    const st = progress.questionStats[q.id] || { attempts: 0, correct: 0, lastWrong: false };
    st.attempts++; if (ok) st.correct++; st.lastWrong = !ok;
    progress.questionStats[q.id] = st;
  });
  let weightedRate = 0;
  DOMAINS.forEach(d => { const da = domainAcc[d.id]; if (da.total > 0) weightedRate += (da.correct / da.total) * (d.weight / 100); });
  const score = Math.min(1000, Math.max(100, Math.round(100 + weightedRate * 900)));
  const now = new Date();
  const dateStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const res = { date: dateStr, mode: ui.examMode, score, correct: totalCorrect, total: ui.examQuestions.length, passed: score >= 700, domainAcc };
  progress.examHistory.push(res); saveProgress();
  ui.examResult = res; ui.examState = 'result';
  render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function returnExamLobby() { ui.examState = 'lobby'; render(); }
function setExamReviewFilter(f) { ui.examReviewFilter = f; render(); }

// =========================================================================
// 9. MODALS, THEME, OFFLINE STATUS & SERVICE WORKER BOOTSTRAP
// =========================================================================
let pendingConfirmAction = null;
function openConfirmDialog(title, message, okLabel, onConfirm, isDanger = false) {
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-message').textContent = message;
  const okBtn = document.getElementById('confirm-ok');
  okBtn.textContent = okLabel || '実行する';
  okBtn.className = `btn btn-sm ${isDanger ? 'btn-danger' : 'btn-primary'}`;
  pendingConfirmAction = onConfirm;
  document.getElementById('confirm-modal').classList.add('open');
}
function closeConfirmDialog() {
  document.getElementById('confirm-modal').classList.remove('open');
  pendingConfirmAction = null;
}

// AI Settings Modal
const MODEL_PRESETS = {
  gemini: [
    { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon（最上位）' },
    { id: 'gemini-4-neon', label: 'Gemini 4 Neon（上位・高速）' },
    { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen（標準）' },
    { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash' },
    { id: 'gemini-3.5-flash-lite', label: '3.5 Flash-Lite（最安）' }
  ],
  openai: [
    { id: 'gpt-6.3-astra', label: 'GPT-6.3 Astra（最上位）' },
    { id: 'gpt-6.2-sol', label: 'GPT-6.2 Sol（標準）' },
    { id: 'gpt-6.1-terra', label: 'GPT-6.1 Terra（高速）' },
    { id: 'gpt-6-luna', label: 'GPT-6 Luna（最安）' }
  ],
  custom: []
};

function selectModelPreset(modelId) {
  const input = document.getElementById('ai-model');
  if (input) input.value = modelId;
  renderModelPresets();
}

function renderModelPresets() {
  const prov = document.getElementById('ai-provider').value;
  const wrap = document.getElementById('ai-model-presets');
  const curr = (document.getElementById('ai-model').value || '').trim();
  const list = MODEL_PRESETS[prov] || [];
  if (!wrap) return;
  wrap.innerHTML = list.map(m => `
    <button type="button" onclick="selectModelPreset('${m.id}')" class="pill ${curr === m.id ? 'active' : ''}">${m.label}</button>
  `).join('');
}

function syncAiModalFields() {
  const prov = document.getElementById('ai-provider').value;
  document.getElementById('ai-custom-url-wrap').style.display = prov === 'custom' ? 'block' : 'none';
  const hint = document.getElementById('ai-model-hint');
  const modelInput = document.getElementById('ai-model');
  if (prov === 'gemini') {
    hint.innerHTML = '上位推論は <code>gemini-4-carbon</code> / <code>gemini-4-neon</code>、バランスは <code>gemini-4-hydrogen</code> がおすすめ';
    if (!modelInput.value || modelInput.value.startsWith('gpt-') || modelInput.value === 'gemini-2.5-flash') {
      modelInput.value = 'gemini-4-hydrogen';
    }
  } else if (prov === 'openai') {
    hint.innerHTML = '最上位は <code>gpt-6.3-astra</code>、普段使いは <code>gpt-6.2-sol</code> / <code>gpt-6.1-terra</code> がおすすめ';
    if (!modelInput.value || modelInput.value.startsWith('gemini-')) {
      modelInput.value = 'gpt-6.2-sol';
    }
  } else {
    hint.innerHTML = 'OpenRouter / Groq などの互換モデルIDを直接入力してください';
  }
  renderModelPresets();
}

function openAiModal(noticeMsg = '') {
  document.getElementById('ai-provider').value = aiConfig.provider || 'gemini';
  document.getElementById('ai-model').value = aiConfig.model || 'gemini-4-hydrogen';
  document.getElementById('ai-apikey').value = aiConfig.apiKey || '';
  document.getElementById('ai-custom-url').value = aiConfig.customUrl || '';
  syncAiModalFields();
  const fb = document.getElementById('ai-modal-feedback');
  if (noticeMsg) {
    fb.textContent = noticeMsg;
    fb.style.color = 'var(--warning)';
    fb.style.display = 'block';
  } else {
    fb.style.display = 'none';
  }
  document.getElementById('ai-modal').classList.add('open');
}

function closeAiModal() {
  document.getElementById('ai-modal').classList.remove('open');
}

function showAiFeedback(msg, isError = false) {
  const fb = document.getElementById('ai-modal-feedback');
  fb.textContent = msg;
  fb.style.color = isError ? 'var(--error)' : 'var(--success)';
  fb.style.display = 'block';
}

// Theme toggle
function applyTheme(theme) {
  if (theme === 'light' || theme === 'dark') {
    document.documentElement.setAttribute('data-theme', theme);
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme) applyTheme(savedTheme);

document.getElementById('btn-theme').addEventListener('click', () => {
  const curr = document.documentElement.getAttribute('data-theme');
  const isDarkNow = curr === 'dark' || (!curr && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const next = isDarkNow ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
});

// Nav clicks
document.querySelectorAll('nav button[data-tab]').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// Flashcard keyboard shortcuts
document.addEventListener('keydown', e => {
  if (ui.tab !== 'flashcards') return;
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
  if (e.code === 'Space') { e.preventDefault(); flipFlashcard(); }
  else if (e.code === 'ArrowRight') moveFlashcard(1);
  else if (e.code === 'ArrowLeft') moveFlashcard(-1);
});

// Confirm modal events
document.getElementById('confirm-cancel').addEventListener('click', closeConfirmDialog);
document.getElementById('confirm-ok').addEventListener('click', () => {
  const fn = pendingConfirmAction;
  closeConfirmDialog();
  if (fn) fn();
});
document.getElementById('confirm-modal').addEventListener('click', e => {
  if (e.target.id === 'confirm-modal') closeConfirmDialog();
});

// AI Modal events
document.getElementById('btn-ai-modal').addEventListener('click', () => openAiModal());
document.getElementById('btn-close-ai-modal').addEventListener('click', closeAiModal);
document.getElementById('ai-modal').addEventListener('click', e => { if (e.target.id === 'ai-modal') closeAiModal(); });
document.getElementById('ai-provider').addEventListener('change', syncAiModalFields);

document.getElementById('btn-save-ai').addEventListener('click', () => {
  aiConfig = {
    provider: document.getElementById('ai-provider').value,
    model: document.getElementById('ai-model').value.trim(),
    apiKey: document.getElementById('ai-apikey').value.trim(),
    customUrl: document.getElementById('ai-custom-url').value.trim()
  };
  saveAiConfig();
  showAiFeedback('AI採点設定をこの端末に保存しました！');
  render();
});

document.getElementById('btn-clear-ai').addEventListener('click', () => {
  aiConfig = defaultAiConfig();
  saveAiConfig();
  document.getElementById('ai-apikey').value = '';
  showAiFeedback('保存されていたAPIキーを削除しました。');
  render();
});

document.getElementById('btn-test-ai').addEventListener('click', async () => {
  const tempCfg = {
    provider: document.getElementById('ai-provider').value,
    model: document.getElementById('ai-model').value.trim(),
    apiKey: document.getElementById('ai-apikey').value.trim(),
    customUrl: document.getElementById('ai-custom-url').value.trim()
  };
  if (!tempCfg.apiKey) { showAiFeedback('テストするにはAPIキーを入力してください。', true); return; }
  showAiFeedback('接続テスト中...');
  try {
    const raw = await callLlmApi('Reply with JSON: {"status":"ok"}', tempCfg);
    parseJsonFromLlmText(raw);
    showAiFeedback('✓ 接続成功！このまま「設定を保存」を押してください。');
  } catch (err) {
    showAiFeedback(`接続失敗：${err.message}`, true);
  }
});

// Data Modal events
const dataModal = document.getElementById('data-modal');
const modalFeedback = document.getElementById('modal-feedback');
function showModalFeedback(msg, isError = false) {
  modalFeedback.textContent = msg;
  modalFeedback.style.color = isError ? 'var(--error)' : 'var(--success)';
  modalFeedback.style.display = 'block';
}
document.getElementById('btn-data-modal').addEventListener('click', () => { modalFeedback.style.display = 'none'; dataModal.classList.add('open'); });
document.getElementById('btn-close-modal').addEventListener('click', () => dataModal.classList.remove('open'));
dataModal.addEventListener('click', e => { if (e.target === dataModal) dataModal.classList.remove('open'); });

document.getElementById('btn-export-json').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `aws-clf-progress-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showModalFeedback('バックアップJSONを保存しました。');
});

document.getElementById('input-import-json').addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      progress = Object.assign(defaultProgress(), JSON.parse(reader.result));
      saveProgress(); render();
      showModalFeedback('進捗データを復元しました！');
    } catch (err) {
      showModalFeedback('JSONの読み込みに失敗しました。', true);
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

document.getElementById('btn-reset-progress').addEventListener('click', () => {
  openConfirmDialog('学習進捗を初期化しますか？', 'すべてのレッスン完了・演習履歴・アウトプット履歴・模試スコアが削除されます（AI設定は残ります）。', '初期化する', () => {
    progress = defaultProgress(); saveProgress(); render();
    showModalFeedback('学習進捗を初期化しました。');
  }, true);
});

// Offline status banner
function updateOfflineBanner() {
  const banner = document.getElementById('offline-banner');
  if (banner) banner.classList.toggle('show', navigator.onLine === false);
}
window.addEventListener('online', () => { updateOfflineBanner(); if (ui.tab === 'output') render(); });
window.addEventListener('offline', () => { updateOfflineBanner(); if (ui.tab === 'output') render(); });
updateOfflineBanner();

// Register Service Worker for offline subway support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Initial Render
render();

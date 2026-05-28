const MAX_SCORE = 30;
const LOGIN_PASSWORD = "JONA123";

const questions = [
  {
    id: "q1",
    category: "positive",
    title: "果物をどのくらいの頻度で食べますか。",
    note: "果物ジュースは除く",
    max: 3,
    advice: "果物の頻度を増やすと得点が伸びます。",
    paperNote: "DQSJの好ましい構成要素です。果物を含むスコアが高い食事パターンは、複数の栄養素不足が少ない傾向と関連していました。",
    options: scores(["食べなかった", "週1回未満", "週1回", "週2-3回", "週4-6回", "1日1回", "1日2回以上"], [0, 0, 0, 1, 2, 3, 3])
  },
  {
    id: "q2",
    category: "positive",
    title: "豆類をどのくらいの頻度で食べますか。",
    note: "例：大豆製品（豆腐、納豆、豆乳）、大豆以外の豆類",
    max: 3,
    advice: "豆類を週4回以上、できれば毎日1回に近づけると得点が伸びます。",
    paperNote: "豆類はDQSJで選ばれた10構成要素の一つです。日本の食事では野菜や魚とともに食塩摂取とも結びつきやすいため、味付けは控えめにするとよりよい見方になります。",
    options: scores(["食べなかった", "週1回未満", "週1回", "週2-3回", "週4-6回", "1日1回", "1日2回以上"], [0, 0, 1, 1, 2, 3, 3])
  },
  {
    id: "q3",
    category: "positive",
    title: "魚をどのくらいの頻度で食べますか。",
    max: 3,
    advice: "魚を週2-3回以上に近づけると得点が伸びます。",
    paperNote: "魚はDQSJの好ましい構成要素です。DQSJはn-3系脂肪酸、ビタミンB12、ビタミンDなどの摂取と正の関連が示されています。",
    options: scores(["食べなかった", "週1回未満", "週1回", "週2-3回", "週4-6回", "1日1回", "1日2回以上"], [0, 0, 1, 2, 3, 3, 3])
  },
  {
    id: "q4",
    category: "limit",
    title: "ソーセージ、ハム、ベーコンなどの加工肉をどのくらいの頻度で食べますか。",
    max: 1.5,
    advice: "加工肉の頻度を週1回未満に近づけると得点が伸びます。",
    paperNote: "赤肉・加工肉はDQSJで控えたい構成要素です。高得点の食事パターンでは、赤肉・加工肉の摂取が低い方向に評価されます。",
    options: scores(["食べなかった", "週1回未満", "週1回", "週2-3回", "週4-6回", "1日1回", "1日2回以上"], [1.5, 1.5, 1, 0.5, 0, 0, 0])
  },
  {
    id: "q5",
    category: "limit",
    title: "牛肉、豚肉、羊肉をどのくらいの頻度で食べますか。",
    note: "とり肉は除く",
    max: 1.5,
    advice: "赤肉は週1回までに近づけると得点が伸びます。",
    paperNote: "赤肉・加工肉はDQSJの控えたい構成要素です。肉を食べる場合も、頻度を整え、魚・豆類・乳製品など他のたんぱく源と分散させるとスコア上は有利です。",
    options: scores(["食べなかった", "週1回未満", "週1回", "週2-3回", "週4-6回", "1日1回", "1日2回以上"], [1.5, 1.5, 1.5, 1, 0.5, 0, 0])
  },
  {
    id: "q6",
    category: "positive",
    title: "ナッツをどのくらいの頻度で食べますか。",
    max: 3,
    advice: "ナッツを週2-3回以上、できれば週4回以上に近づけると得点が伸びます。",
    paperNote: "ナッツはDQSJの好ましい構成要素で、論文では日本の既存指標で見落とされやすい食品群としても位置づけられています。",
    options: scores(["食べなかった", "週1回未満", "週1回", "週2-3回", "週4-6回", "1日1回", "1日2回以上"], [0, 0, 1, 2, 3, 3, 3])
  },
  {
    id: "q7",
    category: "positive",
    title: "全粒穀物をどのくらいの頻度で食べますか。",
    note: "例：玄米、雑穀米、もち麦ごはん、全粒粉入りのパン、そば、オートミールなどの食物繊維の多い穀物",
    max: 3,
    advice: "全粒穀物を週4-6回以上、できれば毎日1回に近づけると得点が伸びます。",
    paperNote: "全粒穀物はDQSJの好ましい構成要素です。日本では摂取量が少ない食品群として扱われ、食物繊維やミネラルの摂取状況を見るうえで重要です。",
    options: scores(["食べなかった", "週1回未満", "週1回", "週2-3回", "週4-6回", "1日1回", "1日2回以上"], [0, 0, 1, 1, 2, 3, 3])
  },
  {
    id: "q8",
    category: "positive",
    title: "1日にどのくらいの野菜を食べますか。",
    note: "イモ類は除く。1皿の目安：ほうれん草のお浸し小鉢1つ分、サラダ片手に山盛り1杯くらい（1皿＝野菜70gくらい）",
    max: 3,
    advice: "野菜を1日3-4皿に近づけると得点が伸びます。",
    paperNote: "野菜はDQSJの好ましい構成要素です。DQSJは食物繊維、カリウム、ビタミンA・C・K、葉酸などの摂取と正の関連が示されています。",
    options: scores(["食べなかった", "1日1皿未満", "1日1皿", "1日2皿", "1日3皿", "1日4皿", "1日5皿", "1日6皿以上"], [0, 0, 0, 1, 2, 3, 3, 3])
  },
  {
    id: "q9",
    category: "positive",
    title: "牛乳、ヨーグルト、チーズなどの乳製品をどのくらい食べますか。",
    note: "1つ分の目安：牛乳コップ半分（100mL）、ヨーグルト100g、プロセスチーズ1つ、スライスチーズ1枚",
    max: 3,
    advice: "乳製品を週4-6つ分以上、できれば毎日1つ分に近づけると得点が伸びます。",
    paperNote: "乳製品はDQSJの好ましい構成要素です。DQSJはカルシウムやリボフラビンなどの栄養素摂取とも関連していました。",
    options: scores(["食べなかった", "週1つ分未満", "週1つ分", "週2-3つ分", "週4-6つ分", "1日1つ分", "1日2つ分以上"], [0, 0, 0, 1, 2, 3, 3])
  },
  {
    id: "q10",
    category: "limit",
    title: "甘い飲み物をどのくらいの頻度で飲みますか。",
    note: "例：炭酸ジュース、スポーツドリンク、100%でない果物ジュース、乳酸菌飲料など。1杯の目安：200mL",
    max: 3,
    advice: "甘い飲み物を週1杯未満に近づけると得点が伸びます。",
    paperNote: "甘い飲み物はDQSJの控えたい構成要素です。DQSJでは、砂糖入り飲料を少なく保つことが食事の質の一部として評価されます。",
    options: scores(["飲まなかった", "週1杯未満", "週1杯", "週2-3杯", "週4-6杯", "1日1杯", "1日2杯以上"], [3, 3, 2, 1, 1, 0, 0])
  },
  {
    id: "q11",
    category: "salt",
    title: "みそ汁、スープをどのくらいの頻度で飲みますか。",
    max: 1.5,
    advice: "みそ汁・スープの頻度を週2-3杯までに近づけると得点が伸びます。",
    paperNote: "ナトリウムはDQSJで重視される構成要素です。日本では野菜・豆類・魚を多く食べる食事でも食塩が増えやすいため、汁物の頻度と量は重要な調整点です。",
    options: scores(["飲まなかった", "週1杯未満", "週1杯", "週2-3杯", "週4-6杯", "1日1杯", "1日2杯", "1日3杯以上"], [1.5, 1.5, 1.5, 1.5, 1, 0.5, 0, 0])
  },
  {
    id: "q12",
    category: "salt",
    title: "自宅で調理された食事の味付けは、外食など家庭以外で調理された食事と比べてどうですか。",
    max: 1.5,
    advice: "家庭の味付けを薄味寄りにすると得点が伸びます。",
    paperNote: "ナトリウムはDQSJの構成要素ですが、論文では高得点でも食塩摂取が十分に適正とは限らない点が注意されています。味付けは継続して確認したい項目です。",
    options: scores(["かなり薄味", "やや薄味", "おなじくらい", "やや濃い味", "かなり濃い味", "家庭で調理された食事を食べない"], [1.5, 1.5, 1, 0.5, 0, 0])
  }
];

const feedbackHints = {
  q1: {
    subject: "果物",
    enough: "果物は十分に摂れているようです。",
    moderate: "果物はあと少し増やせると、さらに良くなりそうです。",
    improve: "果物が足りないようです。もう少し果物の量や頻度を増やせると良いでしょう。"
  },
  q2: {
    subject: "豆類",
    enough: "豆類は十分に摂れているようです。",
    moderate: "豆類はあと少し増やせると、さらに良くなりそうです。",
    improve: "豆類が足りないようです。豆腐、納豆、豆乳などをもう少し増やせると良いでしょう。"
  },
  q3: {
    subject: "魚",
    enough: "魚は十分に摂れているようです。",
    moderate: "魚はあと少し増やせると、さらに良くなりそうです。",
    improve: "魚が足りないようです。週2〜3回以上を目安に増やせると良いでしょう。"
  },
  q4: {
    subject: "加工肉",
    enough: "加工肉は十分に控えられているようです。",
    moderate: "加工肉はあと少し控えられると、さらに良くなりそうです。",
    improve: "加工肉が多いようです。ソーセージ、ハム、ベーコンなどの頻度を少し控えられると良いでしょう。"
  },
  q5: {
    subject: "赤肉",
    enough: "赤肉は十分に控えられているようです。",
    moderate: "赤肉はあと少し控えられると、さらに良くなりそうです。",
    improve: "赤肉が多いようです。牛肉、豚肉、羊肉の頻度を少し控えられると良いでしょう。"
  },
  q6: {
    subject: "ナッツ",
    enough: "ナッツは十分に摂れているようです。",
    moderate: "ナッツはあと少し増やせると、さらに良くなりそうです。",
    improve: "ナッツが足りないようです。無塩のものを少量ずつ増やせると良いでしょう。"
  },
  q7: {
    subject: "全粒穀物",
    enough: "全粒穀物は十分に摂れているようです。",
    moderate: "全粒穀物はあと少し増やせると、さらに良くなりそうです。",
    improve: "全粒穀物が足りないようです。玄米、雑穀米、全粒粉パンなどを取り入れられると良いでしょう。"
  },
  q8: {
    subject: "野菜",
    enough: "野菜は十分に摂れているようです。",
    moderate: "野菜はあと少し増やせると、さらに良くなりそうです。",
    improve: "野菜が足りないようです。1日3〜4皿を目安に少しずつ増やせると良いでしょう。"
  },
  q9: {
    subject: "乳製品",
    enough: "乳製品は十分に摂れているようです。",
    moderate: "乳製品はあと少し増やせると、さらに良くなりそうです。",
    improve: "乳製品が足りないようです。牛乳、ヨーグルト、チーズなどをもう少し取り入れられると良いでしょう。"
  },
  q10: {
    subject: "甘い飲み物",
    enough: "甘い飲み物は十分に控えられているようです。",
    moderate: "甘い飲み物はあと少し控えられると、さらに良くなりそうです。",
    improve: "甘い飲み物が多いようです。水やお茶に置き換える回数を増やせると良いでしょう。"
  },
  q11: {
    subject: "みそ汁・スープ",
    enough: "みそ汁・スープの頻度は十分に控えられているようです。",
    moderate: "みそ汁・スープはあと少し控えられると、さらに良くなりそうです。",
    improve: "みそ汁・スープが多いようです。頻度や量を少し控えられると良いでしょう。"
  },
  q12: {
    subject: "味付け",
    enough: "味付けは薄味寄りで整っているようです。",
    moderate: "味付けはあと少し薄味に近づけると、さらに良くなりそうです。",
    improve: "味付けが濃いめのようです。もう少し薄味を意識できると良いでしょう。"
  }
};

const state = loadState();

const loginScreen = document.querySelector("#loginScreen");
const appHeader = document.querySelector("#appHeader");
const appShell = document.querySelector("#appShell");
const appFooter = document.querySelector("#appFooter");
const loginRespondentId = document.querySelector("#loginRespondentId");
const loginPassword = document.querySelector("#loginPassword");
const loginError = document.querySelector("#loginError");
const startButton = document.querySelector("#startButton");
const currentRespondentId = document.querySelector("#currentRespondentId");
const profileAge = document.querySelector("#profileAge");
const profileSexInputs = [...document.querySelectorAll('input[name="profileSex"]')];
const profileHeight = document.querySelector("#profileHeight");
const profileWeight = document.querySelector("#profileWeight");
const profileGateMessage = document.querySelector("#profileGateMessage");
const questionsList = document.querySelector("#questionsList");
const completionStatus = document.querySelector("#completionStatus");
const progressFill = document.querySelector("#progressFill");
const progressText = document.querySelector("#progressText");
const resultGate = document.querySelector("#resultGate");
const resultGateMessage = document.querySelector("#resultGateMessage");
const missingList = document.querySelector("#missingList");
const showResultsButton = document.querySelector("#showResultsButton");
const resultsPanel = document.querySelector("#resultsPanel");
const scoreValue = document.querySelector("#scoreValue");
const scoreRing = document.querySelector("#scoreRing");
const resultsHeading = document.querySelector("#resultsHeading");
const evaluationText = document.querySelector("#evaluationText");
const bmiValue = document.querySelector("#bmiValue");
const bmiStatus = document.querySelector("#bmiStatus");
const bmiGauge = document.querySelector("#bmiGauge");
const bmiRangeText = document.querySelector("#bmiRangeText");
const bmiWeightRangeText = document.querySelector("#bmiWeightRangeText");
const bmiAdvice = document.querySelector("#bmiAdvice");
const focusList = document.querySelector("#focusList");
const radarChart = document.querySelector("#radarChart");
const paperSummary = document.querySelector("#paperSummary");
const feedbackList = document.querySelector("#feedbackList");
const recordSummary = document.querySelector("#recordSummary");
const recordSummaryContent = document.querySelector("#recordSummaryContent");
const summaryButton = document.querySelector("#summaryButton");
const savePdfButton = document.querySelector("#savePdfButton");
const closeSummaryButton = document.querySelector("#closeSummaryButton");

loginRespondentId.value = state.respondentId || "";
loginPassword.value = "";
profileAge.value = state.profile.age || "";
setProfileSexValue(state.profile.sex || "");
profileHeight.value = state.profile.height || "";
profileWeight.value = state.profile.weight || "";

renderQuestions();
updateScreen();
updateResults();

loginRespondentId.addEventListener("input", () => {
  loginError.hidden = true;
});

loginPassword.addEventListener("input", () => {
  loginError.hidden = true;
});

loginRespondentId.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    loginPassword.focus();
  }
});

loginPassword.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    startQuestionnaire();
  }
});

startButton.addEventListener("click", startQuestionnaire);
profileAge.addEventListener("input", updateProfile);
profileSexInputs.forEach((input) => input.addEventListener("change", updateProfile));
profileHeight.addEventListener("input", updateProfile);
profileWeight.addEventListener("input", updateProfile);
summaryButton.addEventListener("click", showRecordSummary);
savePdfButton.addEventListener("click", printRecordSummary);
closeSummaryButton.addEventListener("click", closeRecordSummary);
document.querySelector("#resetButton").addEventListener("click", resetAll);
showResultsButton.addEventListener("click", showResults);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !recordSummary.hidden) {
    closeRecordSummary();
  }
});

function scores(labels, values) {
  return labels.map((label, index) => ({
    label,
    value: String(index),
    score: values[index]
  }));
}

function renderQuestions() {
  questionsList.innerHTML = questions.map((question, index) => {
    const note = question.note ? `<p class="question-note">${question.note}</p>` : "";
    const selected = state.answers[question.id];

    return `
      <article class="question-card" data-question="${question.id}">
        <div class="question-top">
          <span class="question-number">${index + 1}</span>
          <div>
            <h3 class="question-title">${question.title}</h3>
            ${note}
          </div>
        </div>
        <div class="option-grid" role="radiogroup" aria-label="${index + 1}. ${question.title}">
          ${question.options.map((option) => `
            <label class="option-card">
              <input
                type="radio"
                name="${question.id}"
                value="${option.value}"
                ${selected === option.value ? "checked" : ""}
              >
              <span>${option.label}</span>
            </label>
          `).join("")}
        </div>
      </article>
    `;
  }).join("");

  questionsList.addEventListener("change", (event) => {
    if (event.target.matches('input[type="radio"]')) {
      const wasComplete = isComplete();
      state.answers[event.target.name] = event.target.value;
      state.resultsRevealed = false;
      persistState();
      updateResults();
      if (!wasComplete && isComplete()) {
        requestAnimationFrame(() => {
          resultGate.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      }
    }
  });
}

function updateResults() {
  const answered = questions.filter((question) => state.answers[question.id] !== undefined);
  const total = questions.reduce((sum, question) => sum + getQuestionScore(question), 0);
  const completion = Math.round((answered.length / questions.length) * 100);
  const complete = answered.length === questions.length;
  const profileComplete = isProfileComplete();
  const angle = Math.round((total / MAX_SCORE) * 360);

  currentRespondentId.textContent = state.respondentId || "";
  completionStatus.textContent = `${answered.length} / ${questions.length} 回答`;
  progressFill.style.width = `${completion}%`;
  progressText.textContent = `${completion}%`;
  updateProfileGateMessage(profileComplete);
  updateResultGate(answered, profileComplete);
  resultGate.hidden = !state.started || state.resultsRevealed;
  resultsPanel.hidden = !state.started || !complete || !profileComplete || !state.resultsRevealed;
  setAnswerLock(!state.started || (complete && state.resultsRevealed));

  if (!state.started || !complete || !profileComplete || !state.resultsRevealed) {
    return;
  }

  scoreValue.textContent = formatScore(total);
  scoreRing.style.background = `conic-gradient(${getScoreColor(total)} ${angle}deg, #e2e8e6 ${angle}deg)`;
  updateCategory("positive", 21, "#positiveScore", "#positiveMeter");
  updateCategory("limit", 6, "#limitScore", "#limitMeter");
  updateCategory("salt", 3, "#saltScore", "#saltMeter");
  updateBmiResult();
  updateEvaluation(total);
  updateFocusList();
  updateRadarChart();
  updatePaperFeedback(total);
}

function updateCategory(category, max, scoreSelector, meterSelector) {
  const total = questions
    .filter((question) => question.category === category)
    .reduce((sum, question) => sum + getQuestionScore(question), 0);
  document.querySelector(scoreSelector).textContent = `${formatScore(total)} / ${formatScore(max)}`;
  document.querySelector(meterSelector).style.width = `${Math.round((total / max) * 100)}%`;
}

function updateEvaluation(total) {
  const ratio = total / MAX_SCORE;
  const evaluation = ratio >= 0.8
    ? ["良好", "全体として食事の質は高めです。低い項目を少し整えると、さらに安定した内容になります。"]
    : ratio >= 0.6
      ? ["おおむね良好", "良い習慣がいくつかあります。点数が低い食品群を1つずつ見直すと改善しやすいです。"]
      : ratio >= 0.4
        ? ["改善の余地あり", "食事の質を伸ばせる項目が複数あります。まずは重点ポイントの上位から取り組むと効率的です。"]
        : ["見直しが必要", "改善余地が大きい状態です。増やしたい食品と控えたい食品・飲料を分けて、少しずつ整えるのがおすすめです。"];

  resultsHeading.textContent = evaluation[0];
  evaluationText.textContent = evaluation[1];
}

function updateFocusList() {
  const candidates = getFocusCandidates();

  if (!candidates.length) {
    focusList.innerHTML = "<li>現時点で満点です。</li>";
    return;
  }

  focusList.innerHTML = candidates
    .map((item) => `<li>${item.advice}（+${formatScore(item.loss)}点の余地）</li>`)
    .join("");
}

function getFocusCandidates() {
  return questions
    .filter((question) => state.answers[question.id] !== undefined)
    .map((question) => ({
      title: question.title.replace("どのくらいの頻度で", ""),
      loss: question.max - getQuestionScore(question),
      advice: question.advice
    }))
    .filter((item) => item.loss > 0)
    .sort((a, b) => b.loss - a.loss)
    .slice(0, 3);
}

function updatePaperFeedback(total) {
  const positiveTotal = categoryTotal("positive");
  const limitTotal = categoryTotal("limit");
  const saltTotal = categoryTotal("salt");
  const scoreLevel = total >= 24 ? "高め" : total >= 18 ? "中程度" : total >= 12 ? "改善余地あり" : "重点的な見直しが必要";

  paperSummary.textContent = [
    `あなたのDQSJは${formatScore(total)}点で、満点比では${scoreLevel}です。`,
    "元論文では、DQSJは果物、野菜、全粒穀物、乳製品、ナッツ、豆類、魚、赤肉・加工肉、甘い飲み物、ナトリウムの10構成要素で食事の質を見ます。",
    "DQSJが高い人ほど、たんぱく質、食物繊維、カリウム、カルシウム、マグネシウム、鉄、複数のビタミンなどで不足が少ない傾向が示されています。",
    `今回の内訳は、増やしたい食品 ${formatScore(positiveTotal)}/21、控えたい食品・飲料 ${formatScore(limitTotal)}/6、食塩の目安 ${formatScore(saltTotal)}/3 です。食塩は日本の食事で特に重要ですが、高得点でも適正摂取を保証しない点に注意してください。`
  ].join("");

  feedbackList.innerHTML = questions.map((question, index) => {
    const score = getQuestionScore(question);
    const ratio = score / question.max;
    const signal = getSignal(ratio);
    const className = signal.level === "blue" ? "good" : signal.level === "yellow" ? "caution" : "alert";
    const userPercent = Math.round(ratio * 100);
    const hint = getFeedbackHint(question, ratio);

    return `
      <article class="feedback-card ${className}">
        <div class="feedback-title">
          <span>${index + 1}. ${question.title}</span>
          ${renderSignalBadge(signal)}
        </div>
        <div class="comparison-bar" aria-label="${question.title}の満点比">
          <div class="bar-track">
            <span class="bar-fill" style="width:${userPercent}%"></span>
          </div>
          <div class="bar-scale">
          <span>0%</span>
          <span>あなた ${userPercent}%（${formatScore(score)}/${formatScore(question.max)}）</span>
          <span>100%</span>
        </div>
      </div>
      <p class="feedback-hint">${hint}</p>
    </article>
  `;
  }).join("");
}

function updateRadarChart() {
  const size = 360;
  const center = size / 2;
  const radius = 108;
  const levels = [0.25, 0.5, 0.75, 1];
  const labels = ["果物", "豆類", "魚", "加工肉", "赤肉", "ナッツ", "全粒穀物", "野菜", "乳製品", "甘い飲料", "汁物", "味付け"];
  const userRatios = questions.map((question) => getQuestionScore(question) / question.max);

  const point = (index, value) => {
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / questions.length;
    const distance = radius * value;
    return {
      x: center + Math.cos(angle) * distance,
      y: center + Math.sin(angle) * distance
    };
  };
  const points = (values) => values.map((value, index) => {
    const p = point(index, value);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(" ");
  const grid = levels.map((level) => `<polygon class="radar-grid" points="${points(questions.map(() => level))}" fill="none"></polygon>`).join("");
  const axes = questions.map((_, index) => {
    const p = point(index, 1);
    return `<line class="radar-axis" x1="${center}" y1="${center}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}"></line>`;
  }).join("");
  const labelNodes = labels.map((label, index) => {
    const p = point(index, 1.18);
    const anchor = p.x < center - 8 ? "end" : p.x > center + 8 ? "start" : "middle";
    return `<text class="radar-label" x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle">${label}</text>`;
  }).join("");

  radarChart.innerHTML = `
    <svg viewBox="0 0 ${size} ${size}" aria-hidden="true">
      ${grid}
      ${axes}
      <polygon points="${points(userRatios)}" fill="rgba(47, 143, 131, 0.25)" stroke="#2f8f83" stroke-width="3"></polygon>
      ${labelNodes}
    </svg>
  `;
}

function getSignal(ratio) {
  if (ratio >= 0.8) {
    return { level: "blue", label: "青信号", icon: "●" };
  }
  if (ratio >= 0.5) {
    return { level: "yellow", label: "黄信号", icon: "▲" };
  }
  return { level: "red", label: "赤信号", icon: "×" };
}

function renderSignalBadge(signal) {
  const className = signal.level === "yellow" ? "yellow" : signal.level === "red" ? "red" : "";
  return `<span class="signal-badge ${className}"><span class="signal-icon" aria-hidden="true">${signal.icon}</span>${signal.label}</span>`;
}

function getFeedbackHint(question, ratio) {
  const hints = feedbackHints[question.id];
  if (!hints) {
    return ratio >= 0.8 ? "十分に整っているようです。" : question.advice;
  }
  if (ratio >= 0.8) {
    return hints.enough;
  }
  if (ratio >= 0.5) {
    return hints.moderate;
  }
  return hints.improve;
}

function categoryTotal(category) {
  return questions
    .filter((question) => question.category === category)
    .reduce((sum, question) => sum + getQuestionScore(question), 0);
}

function getQuestionScore(question) {
  const answer = getAnswer(question);
  return answer ? answer.score : 0;
}

function getAnswer(question) {
  return question.options.find((option) => option.value === state.answers[question.id]);
}

function isComplete() {
  return questions.every((question) => state.answers[question.id] !== undefined);
}

function showResults() {
  if (!state.started || !isComplete() || !isProfileComplete()) {
    return;
  }

  state.resultsRevealed = true;
  persistState();
  updateResults();
  requestAnimationFrame(() => {
    resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function setAnswerLock(locked) {
  questionsList.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.disabled = locked;
  });
  [profileAge, profileHeight, profileWeight, ...profileSexInputs].forEach((input) => {
    input.disabled = locked;
  });
}

function startQuestionnaire() {
  const id = loginRespondentId.value.trim();
  const password = loginPassword.value.trim();
  if (!id || password !== LOGIN_PASSWORD) {
    loginError.textContent = !id ? "IDを入力してください。" : "パスワードが違います。";
    loginError.hidden = false;
    (!id ? loginRespondentId : loginPassword).focus();
    return;
  }

  state.respondentId = id;
  state.answers = {};
  state.profile = { age: "", sex: "", height: "", weight: "" };
  state.started = true;
  state.resultsRevealed = false;
  loginPassword.value = "";
  persistState();
  questionsList.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.checked = false;
    input.disabled = false;
  });
  profileAge.value = "";
  setProfileSexValue("");
  profileHeight.value = "";
  profileWeight.value = "";
  updateScreen();
  updateResults();
  requestAnimationFrame(() => {
    appHeader.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function updateScreen() {
  loginScreen.hidden = state.started;
  appHeader.hidden = !state.started;
  appShell.hidden = !state.started;
  appFooter.hidden = !state.started;
  currentRespondentId.textContent = state.respondentId || "";
}

function updateProfile() {
  state.profile = {
    age: profileAge.value.trim(),
    sex: getProfileSexValue(),
    height: profileHeight.value.trim(),
    weight: profileWeight.value.trim()
  };
  state.resultsRevealed = false;
  persistState();
  updateResults();
}

function isProfileComplete() {
  const age = Number(state.profile.age);
  const height = Number(state.profile.height);
  const weight = Number(state.profile.weight);
  return age >= 18 && age <= 120 && Boolean(state.profile.sex) && height >= 100 && height <= 230 && weight >= 20 && weight <= 250;
}

function updateProfileGateMessage(profileComplete) {
  if (!state.started) {
    return;
  }
  profileGateMessage.classList.toggle("ready", profileComplete);
  profileGateMessage.textContent = profileComplete
    ? "基本情報の入力は完了しています。"
    : "結果表示には、18歳以上の年齢・性別・身長・体重の入力が必要です。";
}

function updateBmiResult() {
  const bmi = calculateBmi();
  const target = getTargetBmiRange(Number(state.profile.age));
  const status = getBmiStatus(bmi, target);
  const weightRange = getTargetWeightRange(target);

  bmiValue.textContent = bmi.toFixed(1);
  bmiStatus.textContent = status.label;
  bmiStatus.className = status.className;
  bmiGauge.innerHTML = renderBmiGauge(bmi, target);
  bmiRangeText.textContent = `${state.profile.age}歳の目標BMI範囲は ${target.min.toFixed(1)}〜${target.max.toFixed(1)} kg/m² です。`;
  bmiWeightRangeText.innerHTML = `
    <span>現在の身長 ${formatNumber(state.profile.height)} cm での目標体重の幅</span>
    <strong>${weightRange.min.toFixed(1)}〜${weightRange.max.toFixed(1)} kg</strong>
  `;
  bmiAdvice.textContent = status.advice;
}

function calculateBmi() {
  const heightM = Number(state.profile.height) / 100;
  return Number(state.profile.weight) / (heightM * heightM);
}

function getTargetBmiRange(age) {
  if (age <= 49) {
    return { min: 18.5, max: 24.9 };
  }
  if (age <= 64) {
    return { min: 20.0, max: 24.9 };
  }
  return { min: 21.5, max: 24.9 };
}

function getTargetWeightRange(target) {
  const heightM = Number(state.profile.height) / 100;
  return {
    min: target.min * heightM * heightM,
    max: target.max * heightM * heightM
  };
}

function renderBmiGauge(bmi, target) {
  const min = 15;
  const max = 35;
  const span = max - min;
  const clamp = (value) => Math.min(max, Math.max(min, value));
  const lowWidth = ((target.min - min) / span) * 100;
  const goodWidth = ((target.max - target.min) / span) * 100;
  const highWidth = 100 - lowWidth - goodWidth;
  const goodStart = lowWidth;
  const goodEnd = lowWidth + goodWidth;
  const pointer = ((clamp(bmi) - min) / span) * 100;

  return `
    <div class="bmi-gauge-track">
      <span class="bmi-segment low" style="left:0%; width:${lowWidth}%">やせ</span>
      <span class="bmi-segment good" style="left:${goodStart}%; width:${goodWidth}%">適正</span>
      <span class="bmi-segment high" style="left:${goodEnd}%; width:${highWidth}%">肥満</span>
      <span class="bmi-boundary" style="left:${goodStart}%"></span>
      <span class="bmi-boundary" style="left:${goodEnd}%"></span>
      <span class="bmi-pointer" style="left:${pointer}%"></span>
    </div>
    <div class="bmi-scale-labels">
      <span class="edge-start" style="left:0%">BMI ${min}</span>
      <span style="left:${goodStart}%">${target.min.toFixed(1)}</span>
      <span style="left:${goodEnd}%">${target.max.toFixed(1)}</span>
      <span class="edge-end" style="left:100%">BMI ${max}以上</span>
    </div>
  `;
}

function getBmiStatus(bmi, target) {
  if (bmi < target.min) {
    return {
      label: "やせ",
      className: "low",
      advice: "目標範囲より低めです。食事量が不足していないか、主食・主菜・乳製品などを無理なく確保できているか確認しましょう。体重減少が続く場合は医療者へ相談してください。"
    };
  }
  if (bmi <= target.max) {
    return {
      label: "ちょうどよい",
      className: "",
      advice: "年齢を考慮した目標範囲内です。現在の体重を保ちながら、DQSJの低い項目を少しずつ整える方針がよさそうです。"
    };
  }
  if (bmi < 30) {
    return {
      label: "肥満ぎみ",
      className: "high",
      advice: "目標範囲より高めです。甘い飲み物、加工肉、汁物や濃い味付けの頻度を見直し、野菜・魚・豆類などを組み合わせて食事全体を整えましょう。"
    };
  }
  return {
    label: "肥満",
    className: "very-high",
    advice: "目標範囲を大きく上回っています。急な制限よりも、飲み物・間食・食塩・主食量などを段階的に見直すのがおすすめです。必要に応じて医療者へ相談してください。"
  };
}

function updateResultGate(answered, profileComplete) {
  const missingQuestions = questions
    .map((question, index) => ({ question, index }))
    .filter((item) => state.answers[item.question.id] === undefined);
  const missingProfiles = getMissingProfileItems();
  const complete = missingQuestions.length === 0 && profileComplete;

  resultGateMessage.textContent = complete
    ? "すべての入力が完了しました。結果を表示できます。"
    : "まだ入力が終わっていない項目があります。";
  showResultsButton.disabled = !complete;
  missingList.innerHTML = "";

  missingProfiles.forEach((label) => {
    missingList.insertAdjacentHTML("beforeend", `<li>基本情報：${label}</li>`);
  });
  missingQuestions.forEach((item) => {
    missingList.insertAdjacentHTML(
      "beforeend",
      `<li>質問${item.index + 1}：${item.question.title}</li>`
    );
  });
}

function getMissingProfileItems() {
  const missing = [];
  const age = Number(state.profile.age);
  const height = Number(state.profile.height);
  const weight = Number(state.profile.weight);

  if (!(age >= 18 && age <= 120)) {
    missing.push("年齢（18歳以上）");
  }
  if (!state.profile.sex) {
    missing.push("性別");
  }
  if (!(height >= 100 && height <= 230)) {
    missing.push("身長");
  }
  if (!(weight >= 20 && weight <= 250)) {
    missing.push("体重");
  }
  return missing;
}

function getProfileSexValue() {
  return profileSexInputs.find((input) => input.checked)?.value || "";
}

function setProfileSexValue(value) {
  profileSexInputs.forEach((input) => {
    input.checked = input.value === value;
  });
}

function getScoreColor(total) {
  const ratio = total / MAX_SCORE;
  if (ratio >= 0.8) return "#6f4aa8";
  if (ratio >= 0.6) return "#5f63b6";
  if (ratio >= 0.4) return "#c8871f";
  return "#d95d4f";
}

function formatScore(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function formatNumber(value) {
  const number = Number(value);
  return Number.isInteger(number) ? String(number) : number.toFixed(1);
}

function getSexLabel(value) {
  const labels = {
    female: "女性",
    male: "男性",
    other: "その他",
    no_answer: "回答しない"
  };
  return labels[value] || "未入力";
}

function showRecordSummary() {
  if (!state.started || !isComplete() || !isProfileComplete() || !state.resultsRevealed) {
    return;
  }

  const total = questions.reduce((sum, question) => sum + getQuestionScore(question), 0);
  const focusItems = getFocusCandidates();
  const dateLabel = new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
  const itemRows = questions.map((question, index) => {
    const score = getQuestionScore(question);
    const ratio = score / question.max;
    const signal = getSignal(ratio);
    const label = feedbackHints[question.id]?.subject || `質問${index + 1}`;
    const hint = getFeedbackHint(question, ratio);

    return `
      <li class="record-item">
        <div>
          <strong>${index + 1}. ${label}</strong>
          <span>${hint}</span>
        </div>
        <div class="record-item-score">
          ${renderSignalBadge(signal)}
          <span>${formatScore(score)} / ${formatScore(question.max)}</span>
        </div>
      </li>
    `;
  }).join("");

  recordSummaryContent.innerHTML = `
    <article class="record-sheet">
      <div class="record-sheet-head">
        <div>
          <p>Diet Quality Score Japan</p>
          <h3>DQSJ 食習慣質問票 結果記録</h3>
        </div>
        <div class="record-meta">
          <span>ID：${state.respondentId || "未入力"}</span>
          <span>表示日：${dateLabel}</span>
        </div>
      </div>

      <div class="record-score-row">
        <div class="record-score-main">
          <span>合計</span>
          <strong>${formatScore(total)} / 30</strong>
          <em>${resultsHeading.textContent}</em>
        </div>
        <div class="record-profile">
          <span>年齢：${state.profile.age}歳</span>
          <span>性別：${getSexLabel(state.profile.sex)}</span>
          <span>BMI：${bmiValue.textContent}（${bmiStatus.textContent}）</span>
        </div>
      </div>

      <div class="record-summary-grid">
        <div><span>増やしたい食品</span><strong>${formatScore(categoryTotal("positive"))} / 21</strong></div>
        <div><span>控えたい食品・飲料</span><strong>${formatScore(categoryTotal("limit"))} / 6</strong></div>
        <div><span>食塩の目安</span><strong>${formatScore(categoryTotal("salt"))} / 3</strong></div>
      </div>

      <section class="record-focus">
        <h4>重点ポイント</h4>
        <ol>
          ${focusItems.length ? focusItems.map((item) => `<li>${item.advice}</li>`).join("") : "<li>現時点で満点です。</li>"}
        </ol>
      </section>

      <section class="record-items">
        <h4>項目別の記録</h4>
        <ul>${itemRows}</ul>
      </section>

      <p class="record-note">スマホではこの画面をスクリーンショットで保存できます。PDFにしたい場合は「PDF保存 / 印刷」を押してください。</p>
    </article>
  `;
  recordSummary.hidden = false;
  document.body.classList.add("record-open");
}

function closeRecordSummary() {
  recordSummary.hidden = true;
  document.body.classList.remove("record-open");
}

function printRecordSummary() {
  if (recordSummary.hidden) {
    return;
  }
  document.body.classList.add("record-printing");
  window.print();
}

window.addEventListener("afterprint", () => {
  document.body.classList.remove("record-printing");
});

function resetAll() {
  closeRecordSummary();
  state.answers = {};
  state.respondentId = "";
  state.profile = { age: "", sex: "", height: "", weight: "" };
  state.started = false;
  state.resultsRevealed = false;
  loginRespondentId.value = "";
  loginPassword.value = "";
  profileAge.value = "";
  setProfileSexValue("");
  profileHeight.value = "";
  profileWeight.value = "";
  loginError.hidden = true;
  persistState();
  questionsList.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.checked = false;
    input.disabled = false;
  });
  updateScreen();
  updateResults();
}

function persistState() {
  localStorage.setItem("dqsj-app-state", JSON.stringify(state));
}

function loadState() {
  try {
    return normalizeState(JSON.parse(localStorage.getItem("dqsj-app-state")));
  } catch {
    return normalizeState();
  }
}

function normalizeState(saved = {}) {
  return {
    respondentId: saved.respondentId || "",
    answers: saved.answers || {},
    profile: saved.profile || { age: "", sex: "", height: "", weight: "" },
    started: false,
    resultsRevealed: false
  };
}

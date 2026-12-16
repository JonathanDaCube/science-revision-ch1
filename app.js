const levels = [
  {
    title: "成長階段車站",
    questions: [
      {
        question: "以下哪個順序最能代表人的一生會經歷的成長階段？",
        choices: ["嬰兒期 → 兒童期 → 青春期 → 成年期 → 老年期", "兒童期 → 嬰兒期 → 成年期 → 青春期 → 老年期", "嬰兒期 → 青春期 → 兒童期 → 老年期 → 成年期", "青春期 → 嬰兒期 → 兒童期 → 成年期 → 老年期"],
        answer: "嬰兒期 → 兒童期 → 青春期 → 成年期 → 老年期",
        explanation: "人的一生會經歷嬰兒期、兒童期、青春期、成年期和老年期。"
      },
      {
        question: "按照課本的分類，青春期大約是甚麼年齡？",
        choices: ["0–2 歲", "3–9 歲", "10–20 歲", "60 歲以上"],
        answer: "10–20 歲",
        explanation: "青春期大約在 10–20 歲，是由兒童逐漸成長為成人的階段。"
      },
      {
        question: "小朋友通常在哪個階段學習走路和說話？",
        choices: ["嬰兒期", "成年期", "青春期", "老年期"],
        answer: "嬰兒期",
        explanation: "嬰兒期是生命早期的重要成長階段，身體和動作能力快速發展。"
      },
      {
        question: "課本把 3–9 歲大致歸入哪個成長階段？",
        choices: ["兒童期", "老年期", "成年期", "青春期"],
        answer: "兒童期",
        explanation: "課本將 3–9 歲列為兒童期，之後逐漸進入青春期。"
      },
      {
        question: "課本把 60 歲以上大致歸入哪個成長階段？",
        choices: ["青春期", "嬰兒期", "老年期", "兒童期"],
        answer: "老年期",
        explanation: "老年期通常指 60 歲以上；每個人實際的成長和生活經驗都不同。"
      }
    ]
  },
  {
    title: "身體研究所",
    questions: [
      {
        question: "青春期常見的身體變化是甚麼？",
        choices: ["身高和體重快速增加", "身體停止生長", "所有人的變化完全相同", "身體機能逐漸退化"],
        answer: "身高和體重快速增加",
        explanation: "青春期常見急速增高和體重增加，但每個人的發育時間和速度不一樣。"
      },
      {
        question: "以下哪項是青春期男孩可能出現的變化？",
        choices: ["聲音逐漸變低沉", "身高立即停止增長", "不再需要睡眠", "每個人都會長出相同的鬍鬚"],
        answer: "聲音逐漸變低沉",
        explanation: "聲音變低沉、喉結較明顯和長出腋毛等，都是部分男孩青春期可能出現的變化。"
      },
      {
        question: "以下哪項是青春期女孩可能出現的變化？",
        choices: ["乳房開始發育", "心臟停止跳動", "身高不再改變", "所有女孩同一天開始發育"],
        answer: "乳房開始發育",
        explanation: "乳房發育和月經來潮是部分女孩青春期可能出現的變化，開始時間各有不同。"
      },
      {
        question: "精子主要由哪個生殖器官製造？",
        choices: ["睪丸", "卵巢", "子宮", "輸卵管"],
        answer: "睪丸",
        explanation: "睪丸會製造精子；卵巢則會製造卵子。"
      },
      {
        question: "卵子主要由哪個生殖器官製造？",
        choices: ["卵巢", "睪丸", "尿道", "膀胱"],
        answer: "卵巢",
        explanation: "卵巢會製造卵子，卵子排出後會進入輸卵管。"
      }
    ]
  },
  {
    title: "月亮觀測站",
    questions: [
      {
        question: "月經週期中，約在第 14 天通常會發生甚麼？",
        choices: ["卵巢排出卵子", "第一次開始長高", "子宮停止活動", "月經一定開始"],
        answer: "卵巢排出卵子",
        explanation: "在約 28 天的週期例子中，排卵通常約在第 14 天；實際週期長短會因人而異。"
      },
      {
        question: "如果卵子沒有受精，子宮內膜通常會怎樣？",
        choices: ["脫落並隨經血排出體外", "變成卵巢", "永久留在輸卵管", "立刻停止生長"],
        answer: "脫落並隨經血排出體外",
        explanation: "沒有受精時，增厚的子宮內膜會脫落，形成月經並排出體外。"
      },
      {
        question: "子宮內膜在月經週期中會有甚麼變化？",
        choices: ["逐漸增厚，為可能的懷孕作準備", "變成精子", "完全不會改變", "移到膀胱內"],
        answer: "逐漸增厚，為可能的懷孕作準備",
        explanation: "子宮內膜會逐漸增厚；若沒有受精，之後便會脫落形成月經。"
      },
      {
        question: "排卵後，卵子通常會進入哪個部位？",
        choices: ["輸卵管", "氣管", "食道", "膀胱"],
        answer: "輸卵管",
        explanation: "卵子由卵巢排出後會進入輸卵管。"
      },
      {
        question: "關於月經週期，哪個說法正確？",
        choices: ["每個人的週期和經期都可能不同", "每個人的週期必定剛好 28 天", "月經代表身體生病", "週期每次都完全一樣"],
        answer: "每個人的週期和經期都可能不同",
        explanation: "約 28 天只是常見的示例；週期和經期長短因人而異，也可能有變化。"
      }
    ]
  },
  {
    title: "溝通練習場",
    questions: [
      {
        question: "你和家人對放學後的安排有不同想法，怎樣做比較好？",
        scenario: "你想參加活動，家人則擔心你沒有足夠時間休息和做功課。",
        choices: ["冷靜說明自己的想法，也聆聽家人的擔心，一起商量", "大聲責怪家人不明白自己", "不說一聲就偷偷去", "立刻放棄所有興趣"],
        answer: "冷靜說明自己的想法，也聆聽家人的擔心，一起商量",
        explanation: "尊重地表達和耐心聆聽，有助大家理解彼此並找出合適的方法。"
      },
      {
        question: "朋友拿你的外表開玩笑，令你感到不舒服。你可以怎樣做？",
        choices: ["清楚而平靜地告訴朋友這樣令你不舒服", "假裝沒事，然後也取笑朋友", "立刻和所有朋友絕交", "把感受藏起來，永遠不告訴任何人"],
        answer: "清楚而平靜地告訴朋友這樣令你不舒服",
        explanation: "表達感受和界線是健康溝通的一部分；如需要，也可以找信任的大人幫忙。"
      },
      {
        question: "看到同學的身體發育和自己不同，哪個想法較恰當？",
        choices: ["每個人的成長步伐不同，不應嘲笑或比較", "發育較早的人一定比較健康", "大家應該在同一天發育", "不同就是不正常"],
        answer: "每個人的成長步伐不同，不應嘲笑或比較",
        explanation: "每個人的發育時間和速度都可能不同，尊重差異、不取笑別人很重要。"
      },
      {
        question: "最近你有點煩惱，不知道如何處理。哪個做法較合適？",
        choices: ["找信任的家人、老師或其他成年人傾訴", "獨自忍耐，絕不求助", "把煩惱發洩在同學身上", "因為害羞就責怪自己"],
        answer: "找信任的家人、老師或其他成年人傾訴",
        explanation: "向可信任的人說出感受和困難，是照顧自己的一種方法。"
      },
      {
        question: "朋友正在說自己的煩惱，怎樣聆聽比較有幫助？",
        choices: ["專心聽完，先理解對方，再一起想方法", "立刻打斷並說對方一定錯", "取笑對方太敏感", "不聽內容，只忙著看手機"],
        answer: "專心聽完，先理解對方，再一起想方法",
        explanation: "耐心聆聽和表示理解，能讓朋友感到被尊重；需要時可以陪他找大人協助。"
      }
    ]
  }
];

const state = {
  level: 0,
  questionIndex: 0,
  score: 0,
  streak: 0,
  sound: true,
  unlocked: 0,
  questions: [],
  scoredQuestions: new Set()
};
const QUESTIONS_PER_LEVEL = 5;
const TOTAL_QUESTIONS = levels.length * QUESTIONS_PER_LEVEL;
const $ = (id) => document.getElementById(id);
const views = [$("homeView"), $("factsView"), $("gameView"), $("mapView"), $("resultView")];

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function prepareQuestions() {
  return levels.map((level) => shuffle(level.questions.map((question, sourceIndex) => ({
    ...question,
    sourceIndex,
    choices: shuffle(question.choices)
  }))));
}

function showView(view) {
  views.forEach((item) => item.classList.add("hidden"));
  view.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toast(message) {
  const node = $("toast");
  node.textContent = message;
  node.classList.add("show");
  setTimeout(() => node.classList.remove("show"), 2300);
}

function updateHeader() {
  $("streakCount").textContent = state.streak;
  $("scoreValue").textContent = state.score;
  $("mapScore").textContent = state.score;
}

function playTone(success = true) {
  if (!state.sound) return;
  try {
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.frequency.value = success ? 620 : 180;
    oscillator.type = success ? "sine" : "triangle";
    gain.gain.value = 0.04;
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.12);
  } catch { /* Audio is optional. */ }
}

function renderLevel() {
  const level = levels[state.level];
  const question = state.questions[state.level][state.questionIndex];
  const totalAnsweredPosition = state.level * QUESTIONS_PER_LEVEL + state.questionIndex + 1;
  $("gameTitle").textContent = level.title;
  $("levelLabel").textContent = `· 第 ${state.level + 1} 章`;
  $("progressLabel").textContent = `本章 ${state.questionIndex + 1} / ${QUESTIONS_PER_LEVEL} 題 · 全部 ${totalAnsweredPosition} / ${TOTAL_QUESTIONS} 題`;
  $("progressBar").style.width = `${(totalAnsweredPosition / TOTAL_QUESTIONS) * 100}%`;
  const card = $("challengeCard");
  card.innerHTML = "";

  const kicker = document.createElement("p");
  kicker.className = "question-kicker";
  kicker.textContent = `第 ${state.questionIndex + 1} 題 · ${question.scenario ? "情境小偵探" : "選擇題"}`;
  const title = document.createElement("h3");
  title.className = "question-title";
  title.textContent = question.question;
  card.append(kicker, title);

  if (question.scenario) {
    const scenario = document.createElement("div");
    scenario.className = "scenario";
    const label = document.createElement("b");
    label.textContent = "情境：";
    scenario.append(label, document.createTextNode(question.scenario));
    card.append(scenario);
  }

  const grid = document.createElement("div");
  grid.className = "choice-grid";
  question.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.type = "button";
    button.dataset.answer = String(choice === question.answer);
    button.textContent = `${String.fromCharCode(65 + index)}. ${choice}`;
    button.addEventListener("click", () => answerQuestion(button, choice === question.answer, question));
    grid.append(button);
  });
  card.append(grid);
}

function answerQuestion(button, correct, question) {
  const buttons = [...$("challengeCard").querySelectorAll(".choice")];
  buttons.forEach((item) => { item.disabled = true; });
  button.classList.add(correct ? "correct" : "wrong");
  if (!correct) buttons.find((item) => item.dataset.answer === "true")?.classList.add("correct");
  const note = document.createElement("p");
  note.className = `answer-note ${correct ? "good" : "bad"}`;
  note.textContent = correct
    ? `✓ ${question.explanation}`
    : `正確答案：${question.answer}。${question.explanation}`;
  $("challengeCard").append(note);
  state.streak = correct ? state.streak + 1 : 0;
  const questionKey = `${state.level}:${question.sourceIndex}`;
  if (correct && !state.scoredQuestions.has(questionKey)) {
    state.score += 100;
    state.scoredQuestions.add(questionKey);
  }
  updateHeader();
  playTone(correct);
  addNextButton();
}

function addNextButton() {
  const isLastQuestion = state.questionIndex === QUESTIONS_PER_LEVEL - 1;
  const isLastLevel = state.level === levels.length - 1;
  const next = document.createElement("button");
  next.className = "next-button";
  next.type = "button";
  next.textContent = isLastQuestion
    ? (isLastLevel ? "查看成績 →" : "完成本章 →")
    : "下一題 →";
  next.addEventListener("click", () => {
    if (!isLastQuestion) {
      state.questionIndex += 1;
      renderLevel();
      return;
    }
    if (isLastLevel) {
      finishGame();
      return;
    }
    state.unlocked = Math.max(state.unlocked, state.level + 1);
    showView($("mapView"));
    unlockMap();
    toast(`完成「${levels[state.level].title}」！下一章已解鎖。`);
  });
  $("challengeCard").append(next);
}

function startGame() {
  state.level = 0;
  state.questionIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.unlocked = 0;
  state.scoredQuestions.clear();
  state.questions = prepareQuestions();
  updateHeader();
  showView($("mapView"));
  unlockMap();
}

function openLevel(level) {
  if (level > state.unlocked) {
    toast("先完成前面的章節，就能解鎖這個地點喔！");
    return;
  }
  state.level = level;
  state.questionIndex = 0;
  showView($("gameView"));
  renderLevel();
}

function unlockMap() {
  document.querySelectorAll(".map-stop").forEach((stop, index) => {
    stop.classList.toggle("locked", index > state.unlocked);
    stop.classList.toggle("active", index <= state.unlocked);
    stop.querySelector("i").textContent = index < state.unlocked
      ? "已完成"
      : index === state.unlocked
        ? (index === 0 ? "開始" : "已解鎖")
        : "待解鎖";
  });
}

function finishGame() {
  $("finalScore").textContent = state.score;
  showView($("resultView"));
}

$("startButton").addEventListener("click", startGame);
$("quickFactsButton").addEventListener("click", () => showView($("factsView")));
$("closeFactsButton").addEventListener("click", () => showView($("homeView")));
$("quitButton").addEventListener("click", () => { showView($("mapView")); unlockMap(); });
$("retryButton").addEventListener("click", startGame);
$("homeButton").addEventListener("click", () => showView($("homeView")));
$("soundButton").addEventListener("click", () => { state.sound = !state.sound; $("soundButton").textContent = state.sound ? "♫" : "🔇"; });
document.querySelectorAll(".map-stop").forEach((stop) => stop.addEventListener("click", () => openLevel(Number(stop.dataset.level))));

updateHeader();

// Simple JHS Vocab Quiz
// Data: built-in sample + optional CSV import (stored in localStorage)
const STORAGE_KEY = "jhs_vocab_custom_v1";

// --- Built-in word list (sample, ~90 words): en, ja, grade(1/2/3)
const builtinWords = [
  // Grade 1
  {en:"be", ja:"〜である", grade:1},
  {en:"have", ja:"持っている", grade:1},
  {en:"do", ja:"する", grade:1},
  {en:"go", ja:"行く", grade:1},
  {en:"come", ja:"来る", grade:1},
  {en:"like", ja:"好き", grade:1},
  {en:"play", ja:"遊ぶ／（楽器・スポーツを）する", grade:1},
  {en:"study", ja:"勉強する", grade:1},
  {en:"see", ja:"見る", grade:1},
  {en:"eat", ja:"食べる", grade:1},
  {en:"drink", ja:"飲む", grade:1},
  {en:"make", ja:"作る", grade:1},
  {en:"read", ja:"読む", grade:1},
  {en:"write", ja:"書く", grade:1},
  {en:"speak", ja:"話す", grade:1},
  {en:"listen", ja:"聞く", grade:1},
  {en:"apple", ja:"りんご", grade:1},
  {en:"orange", ja:"オレンジ", grade:1},
  {en:"book", ja:"本", grade:1},
  {en:"pen", ja:"ペン", grade:1},
  {en:"school", ja:"学校", grade:1},
  {en:"student", ja:"生徒", grade:1},
  {en:"teacher", ja:"先生", grade:1},
  {en:"family", ja:"家族", grade:1},
  {en:"father", ja:"父", grade:1},
  {en:"mother", ja:"母", grade:1},
  {en:"brother", ja:"兄／弟", grade:1},
  {en:"sister", ja:"姉／妹", grade:1},
  {en:"friend", ja:"友だち", grade:1},
  {en:"dog", ja:"犬", grade:1},
  {en:"cat", ja:"猫", grade:1},
  // Grade 2
  {en:"bring", ja:"持ってくる", grade:2},
  {en:"buy", ja:"買う", grade:2},
  {en:"use", ja:"使う", grade:2},
  {en:"want", ja:"欲しい／〜したい", grade:2},
  {en:"need", ja:"必要とする", grade:2},
  {en:"try", ja:"試す／努力する", grade:2},
  {en:"start", ja:"始める／始まる", grade:2},
  {en:"finish", ja:"終える／終わる", grade:2},
  {en:"travel", ja:"旅行する", grade:2},
  {en:"learn", ja:"学ぶ", grade:2},
  {en:"understand", ja:"理解する", grade:2},
  {en:"help", ja:"助ける", grade:2},
  {en:"open", ja:"開ける／開く", grade:2},
  {en:"close", ja:"閉める／閉まる", grade:2},
  {en:"cold", ja:"寒い／冷たい", grade:2},
  {en:"hot", ja:"暑い／熱い", grade:2},
  {en:"beautiful", ja:"美しい", grade:2},
  {en:"difficult", ja:"難しい", grade:2},
  {en:"easy", ja:"簡単な", grade:2},
  {en:"important", ja:"重要な", grade:2},
  {en:"because", ja:"なぜなら〜だから", grade:2},
  {en:"before", ja:"〜の前に", grade:2},
  {en:"after", ja:"〜の後で", grade:2},
  {en:"during", ja:"〜の間", grade:2},
  {en:"always", ja:"いつも", grade:2},
  {en:"usually", ja:"たいてい", grade:2},
  {en:"sometimes", ja:"ときどき", grade:2},
  {en:"never", ja:"決して〜ない", grade:2},
  {en:"everyone", ja:"みんな／誰も", grade:2},
  {en:"anything", ja:"何か／何でも", grade:2},
  // Grade 3
  {en:"improve", ja:"改善する", grade:3},
  {en:"increase", ja:"増やす／増える", grade:3},
  {en:"reduce", ja:"減らす／減る", grade:3},
  {en:"discover", ja:"発見する", grade:3},
  {en:"develop", ja:"発展させる／発達する", grade:3},
  {en:"protect", ja:"守る", grade:3},
  {en:"environment", ja:"環境", grade:3},
  {en:"community", ja:"地域社会", grade:3},
  {en:"healthy", ja:"健康な", grade:3},
  {en:"medicine", ja:"薬／医学", grade:3},
  {en:"technology", ja:"技術", grade:3},
  {en:"culture", ja:"文化", grade:3},
  {en:"history", ja:"歴史", grade:3},
  {en:"future", ja:"未来", grade:3},
  {en:"opinion", ja:"意見", grade:3},
  {en:"reason", ja:"理由", grade:3},
  {en:"choose", ja:"選ぶ", grade:3},
  {en:"create", ja:"創造する", grade:3},
  {en:"experience", ja:"経験", grade:3},
  {en:"opportunity", ja:"機会", grade:3},
  {en:"solve", ja:"解決する", grade:3},
  {en:"difference", ja:"違い／差", grade:3},
  {en:"similar", ja:"似ている", grade:3},
  {en:"include", ja:"含む", grade:3},
  {en:"except", ja:"〜以外", grade:3},
  {en:"although", ja:"〜だけれども", grade:3},
  {en:"however", ja:"しかしながら", grade:3},
  {en:"therefore", ja:"それゆえに", grade:3},
  {en:"probably", ja:"おそらく", grade:3},
  {en:"certainly", ja:"確かに", grade:3}
];

// Load custom words from localStorage
function loadCustom() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (!s) return [];
    const arr = JSON.parse(s);
    return Array.isArray(arr) ? arr : [];
  } catch { return []; }
}
function saveCustom(words) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}
function resetAll() {
  localStorage.removeItem(STORAGE_KEY);
  alert("保存データを削除しました。ページを再読み込みします。");
  location.reload();
}

let allWords = [...builtinWords, ...loadCustom()];

// Elements
const el = (id)=>document.getElementById(id);
const gradeSel = el("grade");
const numInput = el("numQuestions");
const modeSel = el("mode");
const strictChk = el("strict");
const csvFile = el("csvFile");
const loadCsvBtn = el("loadCsvBtn");

const setup = el("setup");
const quiz = el("quiz");
const result = el("result");

const progress = el("progress");
const scoreBox = el("score");
const questionArea = el("questionArea");
const answerArea = el("answerArea");
const feedback = el("feedback");

const startBtn = el("startBtn");
const submitBtn = el("submitBtn");
const skipBtn = el("skipBtn");
const resetBtn = el("resetBtn");
const retryBtn = el("retryBtn");
const shareBtn = el("shareBtn");
const finalScore = el("finalScore");
const missedList = el("missedList");

let state = {
  queue: [],
  index: 0,
  correct: 0,
  currentQ: null,
  currentMode: "ja2en",
  currentAnswer: null,
  wrongs: []
};

function randInt(n){ return Math.floor(Math.random()*n); }
function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}

function pickWords(grade, count){
  let pool = allWords;
  if (grade==="1"||grade==="2"||grade==="3"){
    pool = allWords.filter(w=>String(w.grade)===grade);
  }
  const unique = [...pool];
  shuffle(unique);
  return unique.slice(0, Math.min(count, unique.length));
}

function makeQuestion(word, mode){
  if (mode==="mix"){
    mode = Math.random()<0.5 ? "ja2en" : "en2ja";
  }
  if (mode==="ja2en"){
    return {
      prompt: `【日本語→英語】「${word.ja}」を英語で？`,
      answer: word.en,
      kind: "input",
      word
    };
  } else { // en2ja (multiple choice)
    // make distractors
    const sameGrade = allWords.filter(w=>w.ja!==word.ja && (w.grade===word.grade));
    shuffle(sameGrade);
    const options = [word.ja, ...sameGrade.slice(0,3).map(w=>w.ja)];
    shuffle(options);
    return {
      prompt: `【英語→日本語】${word.en} の意味は？`,
      answer: word.ja,
      options,
      kind: "choice",
      word
    };
  }
}

function renderQuestion(){
  const q = state.queue[state.index];
  state.currentQ = q;
  progress.textContent = `Q ${state.index+1} / ${state.queue.length}`;
  scoreBox.textContent = `${state.correct} 点`;
  questionArea.textContent = q.prompt;
  feedback.className = "feedback";
  feedback.textContent = "";

  answerArea.innerHTML = "";
  if (q.kind==="input"){
    const input = document.createElement("input");
    input.type = "text";
    input.id = "textAnswer";
    input.placeholder = "英単語を入力";
    input.autocomplete = "off";
    input.addEventListener("keydown",(e)=>{
      if (e.key==="Enter") submitAnswer();
    });
    answerArea.appendChild(input);
    input.focus();
  } else {
    q.options.forEach(op=>{
      const div = document.createElement("div");
      div.className = "choice";
      div.textContent = op;
      div.tabIndex = 0;
      div.addEventListener("click", ()=>selectChoice(div, op));
      div.addEventListener("keydown", (e)=>{ if(e.key==="Enter"||e.key===" "){selectChoice(div, op);} });
      answerArea.appendChild(div);
    });
  }
}

function normalize(s){
  return s.toLowerCase().replace(/\s+/g," ").trim();
}

function submitAnswer(){
  const q = state.currentQ;
  let ok = false;
  let user = "";
  if (q.kind==="input"){
    const input = document.getElementById("textAnswer");
    user = input ? input.value : "";
    if (strictChk.checked){
      ok = user.trim() === q.answer;
    } else {
      ok = normalize(user) === normalize(q.answer);
    }
  } else {
    ok = state.currentAnswer === q.answer;
    user = state.currentAnswer || "";
  }

  if (ok){
    state.correct++;
    feedback.className = "feedback good";
    feedback.textContent = "✔ 正解！";
  } else {
    feedback.className = "feedback bad";
    feedback.textContent = `✘ 不正解：正答は「${q.answer}」`;
    state.wrongs.push({word:q.word, your:user, correct:q.answer, mode:q.kind});
  }

  // Next Q after short delay
  setTimeout(()=>{
    state.index++;
    if (state.index >= state.queue.length){
      finishQuiz();
    } else {
      state.currentAnswer = null;
      renderQuestion();
    }
  }, 550);
}

function selectChoice(div, value){
  Array.from(answerArea.children).forEach(c=>c.classList.remove("selected"));
  div.classList.add("selected");
  state.currentAnswer = value;
}

function startQuiz(){
  const grade = gradeSel.value;
  const num = Math.max(5, Math.min(100, Number(numInput.value)||20));
  const mode = modeSel.value;
  state.currentMode = mode;
  const words = pickWords(grade, num);
  state.queue = words.map(w=>makeQuestion(w, mode));
  state.index = 0;
  state.correct = 0;
  state.wrongs = [];
  setup.classList.add("hidden");
  result.classList.add("hidden");
  quiz.classList.remove("hidden");
  renderQuestion();
}

function finishQuiz(){
  quiz.classList.add("hidden");
  result.classList.remove("hidden");
  const total = state.queue.length;
  finalScore.textContent = `薫風塾｜スコア：${state.correct} / ${total}（正答率 ${(state.correct*100/total).toFixed(0)}%）`;
  if (state.wrongs.length===0){
    missedList.innerHTML = "<p>全問正解！すばらしい🎉</p>";
  } else {
    const items = state.wrongs.map(w=>{
      const qtxt = w.mode==="input" ? `（日→英）${w.word.ja}` : `（英→日）${w.word.en}`;
      return `<li>${qtxt} — あなた: <code>${(w.your||"")}</code> / 正解: <code>${w.correct}</code></li>`;
    }).join("");
    missedList.innerHTML = `<details open><summary>間違えた問題（復習用）</summary><ol>${items}</ol></details>`;
  }
}

function shareResult(){
  const total = state.queue.length;
  const text = `中学英単語テストに挑戦！結果：${state.correct}/${total}（${(state.correct*100/total).toFixed(0)}%）\\n#英単語 #中学英語`;
  navigator.clipboard.writeText(text).then(()=>{
    alert("結果をクリップボードにコピーしました。Xに貼り付けて共有できます。");
  },()=>{
    prompt("コピーできない場合は手動でコピーしてください：", text);
  });
}

function parseCsv(text){
  const lines = text.split(/\\r?\\n/).filter(l=>l.trim().length>0);
  const out = [];
  let start = 0;
  // detect header
  if (lines[0].toLowerCase().includes("en") && lines[0].toLowerCase().includes("ja")){
    start = 1;
  }
  for(let i=start;i<lines.length;i++){
    const row = lines[i].split(",");
    if (row.length<2) continue;
    const en = row[0].trim();
    const ja = row[1].trim();
    const grade = Number((row[2]||"1").trim());
    if (en && ja && (grade===1||grade===2||grade===3)){
      out.push({en, ja, grade});
    }
  }
  return out;
}

async function loadCsvFile(){
  const file = csvFile.files[0];
  if (!file){ alert("CSVファイルを選択してください"); return; }
  const text = await file.text();
  const rows = parseCsv(text);
  if (rows.length===0){ alert("読み込めるデータがありませんでした。"); return; }
  const current = loadCustom();
  const merged = [...current, ...rows];
  saveCustom(merged);
  allWords = [...builtinWords, ...merged];
  alert(`読み込み完了：${rows.length} 件の単語を追加しました。`);
}

startBtn.addEventListener("click", startQuiz);
submitBtn.addEventListener("click", submitAnswer);
skipBtn.addEventListener("click", ()=>{
  feedback.className = "feedback small";
  feedback.textContent = `スキップ：正答は「${state.currentQ.answer}」`;
  state.wrongs.push({word:state.currentQ.word, your:"", correct:state.currentQ.answer, mode:state.currentQ.kind});
  setTimeout(()=>{
    state.index++;
    if (state.index>=state.queue.length) finishQuiz(); else renderQuestion();
  }, 400);
});
retryBtn.addEventListener("click", startQuiz);
shareBtn.addEventListener("click", shareResult);
resetBtn.addEventListener("click", resetAll);
loadCsvBtn.addEventListener("click", loadCsvFile);

// Keyboard accessibility
document.addEventListener("keydown",(e)=>{
  if (quiz.classList.contains("hidden")) return;
  if (e.key==="Enter") submitAnswer();
});


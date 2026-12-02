"use strict";

const categories = [
  { id: "grammar", name: "Grammar", questions: window.quizGrammar },
  { id: "reading", name: "Reading", questions: window.quizReading },
  { id: "listening", name: "Listening", questions: window.quizListening },
];
const card = document.querySelector("#card");
const content = document.querySelector("#quiz-content");
const categoryButtons = [...document.querySelectorAll("[data-category]")];
const levelButtons = [...document.querySelectorAll("[data-level]")];
const totalCount = document.querySelector("#total-count");
const totalProgress = document.querySelector("#total-progress");
const sectionProgress = document.querySelector("#section-progress");
const storageKey = "english-practice-60-v1";
const number = (value) => String(value).replace(/[0-9]/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);

if (categories.every((category) => Array.isArray(category.questions))) {
  startQuiz();
} else {
  content.className = "question-body";
  content.textContent = "کوێزەکە بار نەبوو. تکایە پەڕەکە نوێ بکەرەوە.";
}

function startQuiz() {
  const questions = categories.flatMap((category) => category.questions.map((question, index) => ({
    ...question,
    category: category.id,
    id: category.id + "-" + index,
  })));
  const saved = readSavedProgress();
  const answers = new Map();
  for (const question of questions) {
    const choice = saved?.answers?.[question.id];
    if (Number.isInteger(choice) && choice >= 0 && choice < question.options.length) {
      answers.set(question.id, choice);
    }
  }

  let categoryId = categories.some((category) => category.id === saved?.category) ? saved.category : categories[0].id;
  let level = ["all", "1", "2"].includes(saved?.level) ? saved.level : "all";
  let index = 0;
  let finished = false;
  let narration = null;

  function scope() {
    return questions.filter((question) => question.category === categoryId
      && (level === "all" || String(question.level) === level));
  }

  function selectStart() {
    const firstUnanswered = scope().findIndex((question) => !answers.has(question.id));
    finished = firstUnanswered === -1;
    index = finished ? 0 : firstUnanswered;
  }

  function saveProgress() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        category: categoryId,
        level,
        index,
        finished,
        answers: Object.fromEntries(answers),
      }));
    } catch {
      // The quiz still works if the browser prevents saving progress.
    }
  }

  function scores(items) {
    const answered = items.filter((question) => answers.has(question.id)).length;
    const correct = items.filter((question) => answers.get(question.id) === question.answer).length;
    return { answered, correct, incorrect: answered - correct };
  }

  function updateProgress() {
    const total = answers.size;
    totalCount.textContent = number(total) + " / " + number(questions.length);
    totalProgress.max = questions.length;
    totalProgress.value = total;
  }

  function render(moveFocus = false) {
    if (narration) {
      window.speechSynthesis?.cancel();
      narration = null;
    }
    categoryButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.category === categoryId)));
    levelButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.level === level)));
    updateProgress();
    const items = scope();
    const question = items[index];
    sectionProgress.textContent = finished
      ? "ئەنجامی بەش"
      : "پرسیاری " + number(index + 1) + " لە " + number(items.length);
    content.replaceChildren(finished ? buildSummary(items) : buildQuestion(question, items.length));
    saveProgress();
    if (moveFocus) {
      content.querySelector("h2").focus({ preventScroll: true });
      card.scrollIntoView({ block: "start" });
    }
  }

  function buildQuestion(question, length) {
    const body = element("div", "question-body");

    if (question.passage) {
      const passage = element("div", "passage");
      passage.dir = "ltr";
      passage.lang = "en";
      passage.append(element("h3", "", question.passageTitle), element("p", "", question.passage));
      body.append(passage);
    }

    let transcript;
    if (question.transcript) {
      const listening = element("div", "listening");
      const caption = element("p", "", "گوێ لە دەنگەکە بگرە و وەڵام هەڵبژێرە.");
      listening.append(caption);

      const play = action("لێدانی دەنگ", () => {
        if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance !== "function") {
          caption.textContent = "لەم وێبگەڕە دەنگ بەردەست نییە. دەتوانیت دەقەکە بخوێنیتەوە.";
          transcript.hidden = false;
          return;
        }
        window.speechSynthesis.cancel();
        narration = new SpeechSynthesisUtterance(question.transcript);
        narration.lang = "en-US";
        narration.rate = question.level === 1 ? 0.82 : 0.9;
        narration.onerror = (event) => {
          if (event.error === "interrupted" || event.error === "canceled") return;
          caption.textContent = "دەنگەکە لێ نەدرا. دەتوانیت دەقەکە بخوێنیتەوە.";
          transcript.hidden = false;
        };
        window.speechSynthesis.speak(narration);
      });

      if (question.audio) {
        const audio = document.createElement("audio");
        audio.controls = true;
        audio.preload = "metadata";
        audio.setAttribute("aria-label", "دەنگی پرسیار");
        audio.dir = "ltr";
        audio.addEventListener("error", () => {
          audio.hidden = true;
          play.hidden = false;
        });
        listening.append(audio);
        play.hidden = true;
        audio.src = question.audio;
      }
      listening.append(play);

      transcript = document.createElement("details");
      transcript.hidden = !answers.has(question.id);
      const transcriptText = element("p", "", question.transcript);
      transcriptText.lang = "en";
      transcriptText.dir = "ltr";
      transcript.append(element("summary", "", "دەقی دەنگەکە"), transcriptText);
      listening.append(transcript);
      body.append(listening);
    }

    const heading = element("h2", "prompt", question.prompt);
    heading.id = "question-heading";
    heading.tabIndex = -1;
    heading.dir = "ltr";
    heading.lang = "en";
    body.append(heading);

    const options = element("div", "options");
    options.dir = "ltr";
    options.lang = "en";
    options.setAttribute("role", "group");
    options.setAttribute("aria-labelledby", heading.id);
    const feedback = element("div");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-atomic", "true");
    const previous = action("پرسیاری پێشوو", () => {
      index -= 1;
      render(true);
    });
    const next = action(index === length - 1 ? "بینینی ئەنجام" : "پرسیاری دواتر", () => {
      if (index === length - 1) finished = true;
      else index += 1;
      render(true);
    }, true);
    previous.disabled = index === 0;
    next.disabled = !answers.has(question.id);

    const optionButtons = question.options.map((choice, choiceIndex) => {
      const button = element("button", "option");
      button.type = "button";
      const letter = element("span", "option-letter", "ABCD"[choiceIndex]);
      const label = element("span", "option-text", choice);
      button.append(letter, label);
      button.addEventListener("click", () => {
        if (answers.has(question.id)) return;
        answers.set(question.id, choiceIndex);
        showFeedback(choiceIndex);
        updateProgress();
        saveProgress();
        next.focus({ preventScroll: true });
        if (navigation.getBoundingClientRect().bottom > window.innerHeight) {
          navigation.scrollIntoView({ block: "nearest" });
        }
      });
      options.append(button);
      return button;
    });

    function showFeedback(choice) {
      const correct = choice === question.answer;
      optionButtons.forEach((button, choiceIndex) => {
        button.disabled = true;
        if (choiceIndex === question.answer) button.classList.add("correct");
        if (!correct && choiceIndex === choice) button.classList.add("incorrect");
      });
      feedback.className = "feedback " + (correct ? "correct" : "incorrect");
      const message = element("strong", "", correct ? "✓ وەڵامەکەت ڕاستە" : "✕ وەڵامەکەت هەڵەیە");
      const answer = element("p", "", "وەڵامی ڕاست ");
      const english = element("bdi", "feedback-answer", question.options[question.answer]);
      english.lang = "en";
      english.dir = "ltr";
      answer.append(english);
      feedback.replaceChildren(message, answer, element("p", "", question.explanation));
      next.disabled = false;
      if (transcript) transcript.hidden = false;
    }

    const chosen = answers.get(question.id);
    if (chosen !== undefined) showFeedback(chosen);
    const navigation = element("div", "quiz-actions");
    navigation.append(previous, next);
    body.append(options, feedback, navigation);
    return body;
  }

  function buildSummary(items) {
    const summary = element("div", "summary");
    const category = categories.find((entry) => entry.id === categoryId);
    const heading = element("h2", "", "ئەنجامی ");
    heading.tabIndex = -1;
    const name = element("bdi", "", category.name);
    name.dir = "ltr";
    name.lang = "en";
    heading.append(name);
    const stats = element("div", "summary-grid");
    const section = scores(items);
    for (const [label, value] of [
      ["ڕاست", section.correct],
      ["هەڵە", section.incorrect],
      ["بێ وەڵام", items.length - section.answered],
    ]) {
      const stat = element("div", "summary-stat");
      stat.append(element("strong", "", number(value)), element("span", "", label));
      stats.append(stat);
    }
    const total = scores(questions);
    const totalText = element("p", "summary-total",
      "لە کۆی " + number(questions.length) + " پرسیار، " + number(total.answered)
      + " پرسیارت وەڵام داوەتەوە. " + number(total.correct) + " وەڵام ڕاست بووە.");
    const actions = element("div", "summary-actions");
    const nextCategory = categories.slice(categories.indexOf(category) + 1)
      .concat(categories.slice(0, categories.indexOf(category)))
      .find((entry) => questions.some((question) => question.category === entry.id
        && (level === "all" || String(question.level) === level)
        && !answers.has(question.id)));
    if (nextCategory) {
      actions.append(action("بەردەوامبوون لە " + nextCategory.name, () => {
        categoryId = nextCategory.id;
        selectStart();
        render(true);
      }, true));
    }
    actions.append(action("پێداچوونەوە", () => {
      const firstIncorrect = items.findIndex((question) => answers.get(question.id) !== question.answer);
      index = firstIncorrect === -1 ? 0 : firstIncorrect;
      finished = false;
      render(true);
    }, !nextCategory));
    actions.append(action("دوبارە ڕاهێنان لەم بەشە", () => {
      items.forEach((question) => answers.delete(question.id));
      selectStart();
      render(true);
    }));
    summary.append(heading, stats, totalText, actions);
    return summary;
  }

  categoryButtons.forEach((button) => button.addEventListener("click", () => {
    if (button.dataset.category === categoryId) return;
    categoryId = button.dataset.category;
    selectStart();
    render();
  }));

  levelButtons.forEach((button) => button.addEventListener("click", () => {
    if (button.dataset.level === level) return;
    level = button.dataset.level;
    selectStart();
    render();
  }));

  selectStart();
  if (Number.isInteger(saved?.index) && saved.index >= 0 && saved.index < scope().length) {
    index = saved.index;
    finished = Boolean(saved.finished) && scope().every((question) => answers.has(question.id));
  }
  render();
}

function readSavedProgress() {
  try {
    return JSON.parse(localStorage.getItem(storageKey));
  } catch {
    return null;
  }
}

function element(tag, className = "", copy = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (copy) node.textContent = copy;
  return node;
}

function action(copy, handler, primary = false) {
  const button = element("button", primary ? "button primary" : "button", copy);
  button.type = "button";
  button.addEventListener("click", handler);
  return button;
}

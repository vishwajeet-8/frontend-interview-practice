{
  /* <h3 class="question">Question</h3>
      <button class="btn">Answer 1</button>
      <button class="btn">Answer 2</button>
      <button class="btn">Answer 3</button>
      <button class="btn">Answer 4</button>
      <div>
      <p>Score</p>
      <p>question no.</p>
      </div> */
}
const root = document.getElementById("root");
const question = document.createElement("h3");
const answersList = document.createElement("ul");
const stat = document.createElement("div");
const score = document.createElement("p");
const currQuestion = document.createElement("p");
const nextBtn = document.createElement("button");
nextBtn.className = "nextBtn";

let result;
let currindex = 0;
let answers;
let correct_answer;
let correct_answer_count = 0;

// let question

async function fetchQuestions() {
  try {
    const res = await fetch("https://opentdb.com/api.php?amount=5");
    const data = await res.json();
    result = data.results;
    render();
  } catch (err) {
    console.log(err);
  }
}
fetchQuestions();

function shuffleAnswers(arr) {
  answers = arr;
  for (let i = arr.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [answers[i], answers[j]] = [answers[j], answers[i]];
  }
}

function render() {
  correct_answer = result[currindex].correct_answer;
  shuffleAnswers([
    result[currindex].correct_answer,
    ...result[currindex].incorrect_answers,
  ]);

  question.innerText = `${currindex + 1}. ${result[currindex].question}`;
  for (let answer of answers) {
    const curranswers = document.createElement("li");
    curranswers.innerHTML = `<button>${answer}</button>`;
    answersList.append(curranswers);
  }
  score.innerText = `Score : ${correct_answer_count}`;
  currQuestion.innerText = `${currindex + 1} / ${result.length}`;
  stat.append(score);
  stat.append(currQuestion);

  root.append(question);
  root.append(answersList);
  root.append(stat);

  nextBtn.innerText = "Next";
  root.append(nextBtn);
}

answersList.addEventListener("click", (e) => {
  const answer = e.target.closest("li").innerText;
  if (correct_answer === answer) {
    correct_answer_count += 1;
    alert("Correct Answer");
  } else alert("Correct Answer is " + correct_answer);

  currindex += 1;
  if (currindex === result.length) {
    alert("Score : " + correct_answer_count);
    location.reload(true);
    return;
  }
  root.innerHTML = "";
  answersList.innerHTML = "";
  render();
});

nextBtn.addEventListener("click", () => {
  currindex += 1;
  if (currindex === result.length) {
    alert(correct_answer_count);
    location.reload(true);
    return;
  }
  root.innerHTML = "";
  answersList.innerHTML = "";
  render();
});

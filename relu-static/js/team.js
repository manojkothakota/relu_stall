const entryCard = document.getElementById('entryCard');
const quizCard = document.getElementById('quizCard');
const teamNameInput = document.getElementById('teamNameInput');
const setPasswordInput = document.getElementById('setPasswordInput');
const unlockBtn = document.getElementById('unlockBtn');
const switchBtn = document.getElementById('switchBtn');
const teamNameDisplay = document.getElementById('teamNameDisplay');
const setTag = document.getElementById('setTag');
const quizQuestions = document.getElementById('quizQuestions');
const quizResult = document.getElementById('quizResult');
const quizActions = document.getElementById('quizActions');

let currentTeamName = '';
let currentSet = null;
let selections = {}; // globalQuestionIndex -> optionIndex
let submitted = false;

// flattens every scenario's questions into one ordered list, so scoring
// and the on-screen order always line up regardless of scenario grouping
function flatQuestions() {
  const flat = [];
  currentSet.scenarios.forEach(sc => sc.questions.forEach(q => flat.push(q)));
  return flat;
}

unlockBtn.addEventListener('click', () => {
  const name = teamNameInput.value.trim();
  const pass = setPasswordInput.value.trim();
  if (!name) { toast('Enter your team name'); return; }
  if (!pass) { toast('Enter the set password'); return; }

  const found = QUIZ_SETS.find(s => s.password === pass);
  if (!found) { toast('Wrong password — check with the organizer'); return; }

  const existing = Leaderboard.find(name);
  if (existing) {
    const isSameTeam = confirm(
      `A team named "${existing.name}" already exists with ${existing.score} points.\n\n` +
      `Click OK if this is YOUR team continuing.\n` +
      `Click Cancel if you're a different team — then pick a different name.`
    );
    if (!isSameTeam) {
      toast('Please enter a different, unused team name');
      return;
    }
  }

  currentTeamName = name;
  currentSet = found;
  selections = {};
  submitted = false;
  startQuiz();
});

setPasswordInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') unlockBtn.click(); });

switchBtn.addEventListener('click', () => {
  entryCard.style.display = 'block';
  quizCard.style.display = 'none';
  teamNameInput.value = '';
  setPasswordInput.value = '';
});

function startQuiz() {
  entryCard.style.display = 'none';
  quizCard.style.display = 'block';
  teamNameDisplay.textContent = currentTeamName;
  setTag.textContent = `SET ${currentSet.id}`;
  quizResult.innerHTML = '';
  renderQuestions();
}

function renderQuestions() {
  let globalIdx = 0;
  let html = '';

  currentSet.scenarios.forEach(scenario => {
    html += `<div class="scenario-block" style="margin-bottom:22px;">`;
    if (scenario.title) {
      html += `<h3 style="margin:0 0 6px;font-size:0.85rem;letter-spacing:0.5px;color:var(--relu);">${escapeHtml(scenario.title)}</h3>`;
    }
    if (scenario.text) {
      html += `<p class="muted" style="font-size:0.85rem;line-height:1.6;margin:0 0 14px;">${escapeHtml(scenario.text)}</p>`;
    }
    scenario.questions.forEach(q => {
      const qi = globalIdx++;
      html += `
        <div class="qbox">
          <div style="font-weight:600;margin-bottom:4px;">Q${qi + 1}. ${escapeHtml(q.text)}</div>
          ${q.options.map((opt, oi) => `
            <button type="button" class="opt" data-q="${qi}" data-o="${oi}">${escapeHtml(opt)}</button>
          `).join('')}
        </div>
      `;
    });
    html += `</div>`;
  });

  quizQuestions.innerHTML = html;

  quizQuestions.querySelectorAll('.opt').forEach(btn => {
    btn.addEventListener('click', () => {
      if (submitted) return;
      const qi = btn.dataset.q;
      selections[qi] = Number(btn.dataset.o);
      quizQuestions.querySelectorAll(`.opt[data-q="${qi}"]`).forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  quizActions.innerHTML = `<button id="submitBtn" style="margin-top:6px;">Submit Answers</button>`;
  document.getElementById('submitBtn').addEventListener('click', submitQuiz);
}

function submitQuiz() {
  if (submitted) return;
  const flat = flatQuestions();
  const total = flat.length;
  const answeredCount = Object.keys(selections).length;
  if (answeredCount < total) {
    if (!confirm(`You've only answered ${answeredCount}/${total}. Submit anyway?`)) return;
  }

  let correct = 0;
  flat.forEach((q, qi) => {
    if (selections[qi] === q.correct) correct++;
  });
  const points = correct * POINTS_PER_CORRECT;
  submitted = true;

  // reveal correctness on each button
  flat.forEach((q, qi) => {
    quizQuestions.querySelectorAll(`.opt[data-q="${qi}"]`).forEach(b => {
      const oi = Number(b.dataset.o);
      b.disabled = true;
      if (oi === q.correct) b.classList.add('correct');
      else if (selections[qi] === oi) b.classList.add('wrong');
    });
  });
  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) submitBtn.disabled = true;

  Leaderboard.addScore(currentTeamName, points);
  History.addQuiz({
    team: currentTeamName,
    setId: currentSet.id,
    correct,
    total,
    points,
    timestamp: new Date().toISOString()
  });

  quizResult.innerHTML = `
    <div class="status-msg" style="margin-top:14px;">
      <b style="color:var(--relu);">${currentTeamName}</b> scored
      <b style="color:var(--relu);">${points} points</b>
      (${correct}/${total} correct). Added to the leaderboard.
    </div>
  `;
  quizActions.innerHTML = `<a class="btn secondary" href="leaderboard.html" style="margin-top:12px;">View Leaderboard &rarr;</a>`;
}
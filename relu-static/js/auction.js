const teamRows = document.getElementById('teamRows');
const addRowBtn = document.getElementById('addRowBtn');
const calcBtn = document.getElementById('calcBtn');
const betPercentInput = document.getElementById('betPercent');
const resultCard = document.getElementById('resultCard');
const resultSummary = document.getElementById('resultSummary');
const resultTable = document.getElementById('resultTable');
const addToLeaderboardBtn = document.getElementById('addToLeaderboardBtn');

let rowCount = 0;
let lastResult = null; // { pool, percent, winnerName, winAmount, lossSharePerLoser, teams }

function addRow(prefillName = '', prefillPoints = 20) {
  const idx = rowCount++;
  const row = document.createElement('div');
  row.className = 'team-row';
  row.dataset.idx = idx;
  row.innerHTML = `
    <input type="text" class="rowName" placeholder="Team name" value="${prefillName}">
    <input type="number" class="rowPoints" placeholder="Points" min="0" value="${prefillPoints}">
    <label style="display:flex;align-items:center;gap:6px;font-size:0.7rem;color:var(--muted);justify-content:center;">
      <input type="radio" name="winnerRadio" class="winner-radio" value="${idx}"> win
    </label>
    <button type="button" class="remove-row" title="Remove team">&times;</button>
  `;
  teamRows.appendChild(row);
  row.querySelector('.remove-row').addEventListener('click', () => {
    if (teamRows.children.length <= 2) { toast('Need at least 2 teams'); return; }
    row.remove();
  });
}

// start with 2 rows to match the typical example
addRow('Team A', 20);
addRow('Team B', 20);

addRowBtn.addEventListener('click', () => addRow('', 20));

calcBtn.addEventListener('click', () => {
  const rows = Array.from(teamRows.querySelectorAll('.team-row'));
  const teams = rows.map(r => ({
    name: r.querySelector('.rowName').value.trim(),
    points: Number(r.querySelector('.rowPoints').value),
    winnerRadio: r.querySelector('.winner-radio')
  }));

  if (teams.some(t => !t.name)) { toast('Every team needs a name'); return; }
  if (teams.some(t => isNaN(t.points) || t.points < 0)) { toast('Every team needs valid points'); return; }

  // block duplicate team names within this round
  const lowerNames = teams.map(t => t.name.toLowerCase());
  const hasDupes = lowerNames.some((n, i) => lowerNames.indexOf(n) !== i);
  if (hasDupes) { toast('Two teams in this round have the same name — make each name unique'); return; }

  const winner = teams.find(t => t.winnerRadio.checked);
  if (!winner) { toast('Mark which team won using the radio button'); return; }

  const percent = Number(betPercentInput.value);
  if (isNaN(percent) || percent < 0 || percent > 100) { toast('Wager percentage must be 0–100'); return; }

  const pool = teams.reduce((sum, t) => sum + t.points, 0);
  const winAmount = Math.round(pool * (percent / 100));
  const losers = teams.filter(t => t.name !== winner.name);
  const remainder = pool - winAmount;
  const lossSharePerLoser = losers.length > 0 ? Math.round(remainder / losers.length) : 0;

  lastResult = { pool, percent, winnerName: winner.name, winAmount, lossSharePerLoser, teams: teams.map(t => ({ name: t.name, points: t.points })) };

  resultSummary.innerHTML = `
    <div class="status-msg">
      Combined pool: <b style="color:var(--bet)">${pool} pts</b> &middot;
      Wagered at <b style="color:var(--bet)">${percent}%</b> &middot;
      <b style="color:var(--relu)">${escapeHtml(winner.name)}</b> wins
      <b style="color:var(--relu)">${winAmount} pts</b>,
      ${losers.length > 0 ? `each losing team gets <b style="color:var(--bad)">${lossSharePerLoser} pts</b>` : ''}
    </div>
  `;

  resultTable.innerHTML = `
    <tr><th>Team</th><th>Points In</th><th>Result</th></tr>
    ${teams.map(t => `
      <tr class="${t.name === winner.name ? 'winner-row' : ''}">
        <td>${escapeHtml(t.name)}</td>
        <td>${t.points}</td>
        <td>${t.name === winner.name ? `Won +${winAmount} pts` : `Lost, +${lossSharePerLoser} pts`}</td>
      </tr>
    `).join('')}
  `;

  resultCard.style.display = 'block';
  addToLeaderboardBtn.disabled = false;
  addToLeaderboardBtn.textContent = 'Add Results to Leaderboard';
});

addToLeaderboardBtn.addEventListener('click', () => {
  if (!lastResult) return;
  lastResult.teams.forEach(t => {
    const earned = t.name === lastResult.winnerName ? lastResult.winAmount : lastResult.lossSharePerLoser;
    Leaderboard.addScore(t.name, earned);
  });

  History.addAuction({
    pool: lastResult.pool,
    percent: lastResult.percent,
    winner: lastResult.winnerName,
    winAmount: lastResult.winAmount,
    lossSharePerLoser: lastResult.lossSharePerLoser,
    teams: lastResult.teams,
    timestamp: new Date().toISOString()
  });

  addToLeaderboardBtn.disabled = true;
  addToLeaderboardBtn.textContent = 'Added ✓';
  toast(`Round results added for all ${lastResult.teams.length} teams`);
});

const leaderList = document.getElementById('leaderList');
const resetBtn = document.getElementById('resetBtn');
const exportBtn = document.getElementById('exportBtn');

function render() {
  const teams = Leaderboard.getAll().slice().sort((a, b) => b.score - a.score);
  if (!teams.length) {
    leaderList.innerHTML = `<li class="muted">No teams yet.</li>`;
    return;
  }
  leaderList.innerHTML = teams.map((t, i) => `
    <li>
      <span class="leader-rank ${i === 0 ? 'gold' : ''}">${i + 1}</span>
      <span class="leader-name">${escapeHtml(t.name)}</span>
      <span class="leader-score">${t.score} pts</span>
    </li>
  `).join('');
}

resetBtn.addEventListener('click', () => {
  const pass = prompt('Enter the admin password to reset the leaderboard:');
  if (pass === null) return;
  if (pass !== 'Manoj@2009') { toast('Wrong password'); return; }
  if (!confirm('This clears every team\'s score AND the history logs. Continue?')) return;
  Leaderboard.reset();
  History.resetAll();
  render();
  toast('Leaderboard reset');
});

exportBtn.addEventListener('click', () => {
  if (typeof XLSX === 'undefined') {
    toast('Excel library failed to load — check your internet connection and try again');
    console.error('XLSX is undefined. The xlsx.full.min.js script did not load (check network/firewall/ad-blocker, or that you are running this through a local server, not opened as a file:// path).');
    return;
  }

  try {
    const leaderboard = Leaderboard.getAll().slice().sort((a, b) => b.score - a.score);
    const quizHistory = History.getQuiz();
    const auctionHistory = History.getAuction();

    const wb = XLSX.utils.book_new();

    const wsLeader = XLSX.utils.json_to_sheet(
      leaderboard.length ? leaderboard.map(t => ({ Team: t.name, 'Total Score': t.score })) : [{ Team: '', 'Total Score': '' }]
    );
    XLSX.utils.book_append_sheet(wb, wsLeader, 'Leaderboard');

    const quizRows = quizHistory.map(q => ({
      Team: q.team,
      'Set #': q.setId,
      'Correct': q.correct,
      'Total Questions': q.total,
      'Points Earned': q.points,
      Time: new Date(q.timestamp).toLocaleString()
    }));
    const wsQuiz = XLSX.utils.json_to_sheet(quizRows.length ? quizRows : [{ Team: '', 'Set #': '', Correct: '', 'Total Questions': '', 'Points Earned': '', Time: '' }]);
    XLSX.utils.book_append_sheet(wb, wsQuiz, 'Quiz Results');

    const auctionRows = [];
    auctionHistory.forEach((a, roundIdx) => {
      a.teams.forEach(t => {
        auctionRows.push({
          Round: roundIdx + 1,
          Team: t.name,
          'Points Brought In': t.points,
          'Combined Pool': a.pool,
          'Wager %': a.percent,
          Result: t.name === a.winner ? 'Won' : 'Lost',
          'Points Earned': t.name === a.winner ? a.winAmount : a.lossSharePerLoser,
          Time: new Date(a.timestamp).toLocaleString()
        });
      });
    });
    const wsAuction = XLSX.utils.json_to_sheet(auctionRows.length ? auctionRows : [{ Round: '', Team: '', 'Points Brought In': '', 'Combined Pool': '', 'Wager %': '', Result: '', 'Points Earned': '', Time: '' }]);
    XLSX.utils.book_append_sheet(wb, wsAuction, 'Auction Results');

    XLSX.writeFile(wb, `relu-dsa-stall-results-${new Date().toISOString().slice(0, 10)}.xlsx`);
    toast('Excel file downloaded');
  } catch (err) {
    console.error('Export failed:', err);
    toast('Export failed — check the console (F12) for details');
  }
});

window.addEventListener('storage', (e) => {
  if (e.key === LEADERBOARD_KEY) render();
});

render();
setInterval(render, 2000); // catch same-tab updates too
// ===========================================================
// Local storage: leaderboard + individual history logs
// This is a fully static site (no backend), so everything below is
// saved in THIS device/browser's localStorage. Deploying new code to
// Vercel never clears a visitor's localStorage — it's tied to the
// browser, not the deployment — so scores persist across redeploys
// as long as people keep using the same device/browser for the event.
// For a record that survives even if someone clears their browser,
// use the "Export to Excel" button on the leaderboard page — that
// downloads a real .xlsx file to their computer.
// ===========================================================

const LEADERBOARD_KEY = 'reluLeaderboard';
const QUIZ_HISTORY_KEY = 'reluQuizHistory';
const AUCTION_HISTORY_KEY = 'reluAuctionHistory';

const Leaderboard = {
  getAll() {
    try {
      return JSON.parse(localStorage.getItem(LEADERBOARD_KEY)) || [];
    } catch (e) {
      return [];
    }
  },
  saveAll(list) {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(list));
    // lets other open tabs (e.g. the projector leaderboard tab) update instantly
    window.dispatchEvent(new StorageEvent('storage', { key: LEADERBOARD_KEY }));
  },
  // case-insensitive existence check, used to stop duplicate team names
  find(name) {
    return this.getAll().find(t => t.name.toLowerCase() === name.trim().toLowerCase());
  },
  addScore(name, points) {
    const list = this.getAll();
    const existing = list.find(t => t.name.toLowerCase() === name.trim().toLowerCase());
    if (existing) {
      existing.score += points;
    } else {
      list.push({ name: name.trim(), score: points });
    }
    this.saveAll(list);
  },
  reset() {
    this.saveAll([]);
  }
};

const History = {
  _get(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
      return [];
    }
  },
  _save(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
  },
  getQuiz() { return this._get(QUIZ_HISTORY_KEY); },
  addQuiz(entry) {
    const list = this.getQuiz();
    list.push(entry);
    this._save(QUIZ_HISTORY_KEY, list);
  },
  getAuction() { return this._get(AUCTION_HISTORY_KEY); },
  addAuction(entry) {
    const list = this.getAuction();
    list.push(entry);
    this._save(AUCTION_HISTORY_KEY, list);
  },
  resetAll() {
    this._save(QUIZ_HISTORY_KEY, []);
    this._save(AUCTION_HISTORY_KEY, []);
  }
};

function toast(msg, ms = 2600) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), ms);
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

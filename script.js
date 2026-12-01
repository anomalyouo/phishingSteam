// 1. 背景封面牆：用漸層色塊代替圖片
const colors = ['#3b2a4a', '#1f3b4d', '#4a2a1f', '#222a45', '#2d3b22', '#3a1f2b', '#40351f'];
const covers = document.getElementById('bgCovers');
for (let i = 0; i < 63; i++) {
  const cover = document.createElement('div');
  cover.style.background = `linear-gradient(${140 + (i % 5) * 20}deg, ${colors[i % 7]}, ${colors[(i * 3 + 1) % 7]}cc)`;
  covers.appendChild(cover);
}

// 2. 裝飾用 QR 圖案（三個定位角 + 隨機方塊，不可掃描）
const N = 29;
const qr = document.getElementById('qr');
const local = v => (v < 8 ? v : v >= N - 8 ? v - (N - 8) : -1);

for (let y = 0; y < N; y++) {
  for (let x = 0; x < N; x++) {
    const lx = local(x), ly = local(y);
    const isFinder = lx >= 0 && ly >= 0 && !(x >= N - 8 && y >= N - 8);
    let dark = Math.random() > 0.5;
    if (isFinder) {
      const ring = lx === 0 || lx === 6 || ly === 0 || ly === 6;
      const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
      dark = lx < 7 && ly < 7 && (ring || core);
    }
    const cell = document.createElement('i');
    if (dark) cell.className = 'on';
    qr.appendChild(cell);
  }
}

// 3. 登入表單驗證
const form = document.getElementById('loginForm');
const user = document.getElementById('username');
const pass = document.getElementById('password');
const errorMsg = document.getElementById('errorMsg');
const btn = document.getElementById('loginBtn');

function showError(msg, ...invalid) {
  errorMsg.textContent = msg;
  [user, pass].forEach(el => el.classList.toggle('invalid', invalid.includes(el)));
}

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!user.value.trim()) return showError('請輸入帳戶名稱', user);
  if (!pass.value) return showError('請輸入密碼', pass);

  showError('');
  btn.disabled = true;
  btn.textContent = '登入中…';

  // 模擬送出請求，實際專案請改為呼叫後端 API
  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = '登入';
    showError('帳戶名稱或密碼錯誤，請再試一次', user, pass);
  }, 1000);
});

// 輸入時清除錯誤
form.addEventListener('input', () => showError(''));

// 示範用連結不跳轉
document.querySelectorAll('a[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

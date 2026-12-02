// 1. QR 碼輪播：每 15 秒換一張
const qrImages = ['images/qr_tomori.png', 'images/qr_finger.png', 'images/qr_rick.png'];
const qrImg = document.getElementById('qrImg');
let qrIndex = 0;

qrImages.forEach(src => { new Image().src = src; });  // 預先載入

setInterval(() => {
  qrIndex = (qrIndex + 1) % qrImages.length;
  qrImg.style.opacity = 0;
  setTimeout(() => {
    qrImg.src = qrImages[qrIndex];
    qrImg.style.opacity = 1;
  }, 200);
}, 15000);

// 2. 登入表單驗證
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

// 3. 手機版：顯示 / 隱藏 QR 碼
const loginBox = document.getElementById('loginBox');
document.getElementById('qrShow').addEventListener('click', () => loginBox.classList.add('qr-open'));
document.getElementById('qrHide').addEventListener('click', () => loginBox.classList.remove('qr-open'));

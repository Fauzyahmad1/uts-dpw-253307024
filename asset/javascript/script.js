// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = 'show ' + type;
  setTimeout(() => { toast.className = ''; }, 3300);
}

// ===== FORM VALIDATION =====
function handleSubmit() {
  const nama = document.getElementById('nama')?.value.trim();
  const nik = document.getElementById('nik')?.value.trim();
  const jalur = document.getElementById('jalur')?.value;
  const jurusan = document.getElementById('jurusan')?.value;

  if (!nama || !nik || !jalur || !jurusan) {
    showToast('⚠️ Semua kolom wajib diisi!', 'error');
    return;
  }
  const nikStr = nik.replace(/\D/g, '');
  if (nikStr.length !== 16) {
    showToast('❌ NIK harus tepat 16 digit angka!', 'error');
    return;
  }
  showToast('✅ Pendaftaran berhasil dikirim!', 'success');
  document.getElementById('nama').value = '';
  document.getElementById('nik').value = '';
  document.getElementById('jalur').value = '';
  document.getElementById('jurusan').value = '';
}

// ===== COUNTDOWN TIMER (3 months from today: April 15, 2026 → July 15, 2026) =====
function initCountdown() {
  const el = document.getElementById('countdown-timer');
  if (!el) return;

  const deadline = new Date('2026-07-15T23:59:59');

  function update() {
    const now = new Date();
    const diff = deadline - now;
    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-minutes').textContent = '00';
      document.getElementById('cd-seconds').textContent = '00';
      return;
    }
    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cd-days').textContent    = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent   = String(hours).padStart(2, '0');
    document.getElementById('cd-minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cd-seconds').textContent = String(seconds).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
}

// ===== BACKGROUND IMAGE CHANGER =====
function initBgChanger() {
  const btn = document.getElementById('bg-changer-btn');
  const panel = document.getElementById('bg-panel');
  const fileInput = document.getElementById('bg-file-input');
  if (!btn || !panel) return;

  btn.addEventListener('click', () => panel.classList.toggle('open'));

  // Preset backgrounds (CSS gradient fallbacks since images are external)
  const presets = [
    { label: '🏫', value: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', type: 'gradient' },
    { label: '🌿', value: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)', type: 'gradient' },
    { label: '🌅', value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #fda085 100%)', type: 'gradient' },
    { label: '🌊', value: 'linear-gradient(135deg, #0072ff 0%, #00c6ff 100%)', type: 'gradient' },
  ];

  const presetsContainer = document.getElementById('bg-presets');
  if (presetsContainer) {
    presets.forEach((p, i) => {
      const b = document.createElement('button');
      b.className = 'bg-preset-btn';
      b.title = p.label;
      b.textContent = p.label;
      b.style.background = p.value;
      b.addEventListener('click', () => {
        document.body.style.setProperty('--bg-gradient-override', p.value);
        document.querySelectorAll('body::before').forEach(el => {});
        applyGradientBg(p.value);
        document.querySelectorAll('.bg-preset-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
      });
      presetsContainer.appendChild(b);
    });

    const removeBtn = document.createElement('button');
    removeBtn.className = 'bg-preset-btn remove-bg';
    removeBtn.title = 'Hapus Background';
    removeBtn.textContent = '✕';
    removeBtn.addEventListener('click', () => {
      document.body.classList.remove('has-bg');
      document.body.style.removeProperty('--bg-image');
      document.body.style.background = '';
      styleTag.textContent = '';
      document.querySelectorAll('.bg-preset-btn').forEach(x => x.classList.remove('active'));
    });
    presetsContainer.appendChild(removeBtn);
  }

  const styleTag = document.createElement('style');
  document.head.appendChild(styleTag);

  function applyGradientBg(gradient) {
    document.body.classList.add('has-bg');
    styleTag.textContent = `body::before { background-image: ${gradient} !important; filter: brightness(0.35) !important; }`;
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const url = ev.target.result;
        document.body.classList.add('has-bg');
        styleTag.textContent = `body::before { background-image: url('${url}') !important; filter: brightness(0.18) blur(2px) !important; }`;
        showToast('🖼️ Background berhasil diubah!', 'success');
        panel.classList.remove('open');
      };
      reader.readAsDataURL(file);
    });
  }
}

// ===== ACTIVE NAV =====
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initBgChanger();
  setActiveNav();
});

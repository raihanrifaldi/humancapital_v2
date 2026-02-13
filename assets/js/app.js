(() => {
  'use strict';

  /* =========================
   * Config & State
   * ========================= */
  const defaultConfig = {
    dashboard_title: 'Human Capital v2.0',
    welcome_message: 'Selamat Datang Kembali!',
    user_name: 'Ahmad Rizki'
  };

  const SECTION_META = {
    'review-cv': {
      title: 'Review CV',
      subtitle: 'Lihat profil pelamar dan review CV mereka'
    },
    'dashboard-data': {
      title: 'Dashboard Data',
      subtitle: 'Ringkasan dan analisis data dari Excel yang diupload'
    },
    'history-pekerjaan': {
      title: 'History Pekerjaan',
      subtitle: 'Riwayat pekerjaan karyawan'
    },
    'account-data': {
      title: 'Account Data',
      subtitle: 'Kelola informasi profil dan pengaturan akun Anda'
    }
  };

  const filterColumns = [
    { key: 'hsh', label: 'HSH', id: 'filterHSH' },
    { key: 'fungsi', label: 'Fungsi', id: 'filterFungsi' },
    { key: 'departemen', label: 'Departemen', id: 'filterDepartemen' },
    { key: 'position', label: 'Position', id: 'filterPosition' },
    { key: 'prl_organisasi', label: 'PRL Organisasi', id: 'filterPRLOrganisasi' },
    { key: 'company_home', label: 'Company Home', id: 'filterCompanyHome' }
  ];

  // Sample profiles data (kept from original)
  const seedProfiles = [
    { id: 1, name: 'Budi Santoso', jabatan: 'Full Stack Developer', avatar: 'B', color: 'from-blue-500 to-cyan-500' },
    { id: 2, name: 'Siti Nurhaliza', jabatan: 'UI/UX Designer', avatar: 'S', color: 'from-pink-500 to-rose-500' },
    { id: 3, name: 'Roni Wijaya', jabatan: 'Backend Engineer', avatar: 'R', color: 'from-green-500 to-emerald-500' },
    { id: 4, name: 'Ani Wijaya', jabatan: 'Data Scientist', avatar: 'A', color: 'from-purple-500 to-indigo-500' },
    { id: 5, name: 'Citra Dewi', jabatan: 'Frontend Developer', avatar: 'C', color: 'from-orange-500 to-red-500' },
    { id: 6, name: 'Devi Lestari', jabatan: 'Product Manager', avatar: 'D', color: 'from-indigo-500 to-blue-500' }
  ];

  // Login credentials (demo) - keep same behavior as original
  const validCredentials = {
    admin: 'admin123',
    user: 'user123'
  };

  const GRADIENTS = [
    'from-blue-500 to-cyan-500',
    'from-pink-500 to-rose-500',
    'from-green-500 to-emerald-500',
    'from-purple-500 to-indigo-500',
    'from-orange-500 to-red-500',
    'from-indigo-500 to-blue-500',
    'from-emerald-400 to-cyan-500'
  ];

  const state = {
    config: { ...defaultConfig },
    isLoggedIn: false,

    dashboard: {
      allData: [],
      filteredData: [],
      uploadedFiles: []
    },

    history: {
      allData: [],
      filteredData: [],
      uploadedFiles: []
    },

    cv: {
      profiles: [],
      form: {
        editId: null,
        nama: '',
        jabatan: '',
        cvFile: null,
        fotoFile: null
      }
    }
  };

  /* =========================
   * DOM helpers
   * ========================= */
  const byId = (id) => document.getElementById(id);
  const qs = (sel, parent = document) => parent.querySelector(sel);
  const qsa = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function toSnakeCaseHeader(header) {
    return String(header ?? '')
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '_')
      .replace(/[^\w]/g, '');
  }

  function formatDateTime(date = new Date()) {
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function showSuccessNotification(message = 'Berhasil!') {
    const notification = document.createElement('div');
    notification.className =
      'success-notification fixed top-4 right-4 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 z-50';
    notification.innerHTML = `
      <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
      </svg>
      <span class="font-medium">${escapeHtml(message)}</span>
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2500);
  }

  /* =========================
   * Auth
   * ========================= */
  function updateUserDisplay(userName) {
    const avatar = (userName || 'A').charAt(0).toUpperCase();
    byId('userName').textContent = userName;
    byId('userAvatar').textContent = avatar;
    byId('profileName').textContent = userName;
    byId('profileAvatar').textContent = avatar;
  }

  function checkRememberedUsername() {
    const rememberedUsername = localStorage.getItem('rememberedUsername');
    if (rememberedUsername) {
      byId('username').value = rememberedUsername;
      byId('rememberMe').checked = true;
    }
  }

  function togglePasswordVisibility() {
    const passwordInput = byId('password');
    const eyeIcon = byId('eyeIcon');

    if (!passwordInput || !eyeIcon) return;

    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      eyeIcon.innerHTML =
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM19.5 13.5a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z"></path>';
    } else {
      passwordInput.type = 'password';
      eyeIcon.innerHTML =
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>';
    }
  }

  function showLogin() {
    byId('dashboardPage').classList.add('hidden');
    byId('loginPage').classList.remove('hidden');
  }

  function showDashboard() {
    byId('loginPage').classList.add('hidden');
    byId('dashboardPage').classList.remove('hidden');
  }

  function showLoginError(message) {
    const box = byId('errorMessage');
    const text = byId('errorText');
    if (!box || !text) return;
    text.textContent = message;
    box.classList.remove('hidden');
    box.classList.add('error-message');
    setTimeout(() => box.classList.remove('error-message'), 400);
  }

  function clearLoginError() {
    const box = byId('errorMessage');
    if (!box) return;
    box.classList.add('hidden');
  }

  function handleLoginSubmit(event) {
    event.preventDefault();

    const username = byId('username').value.trim();
    const password = byId('password').value;
    const loginButton = byId('loginButton');

    loginButton.disabled = true;
    loginButton.textContent = 'Sedang masuk...';

    // Simulasi delay (as original)
    setTimeout(() => {
      const isValid = Boolean(validCredentials[username] && validCredentials[username] === password);

      if (isValid) {
        state.isLoggedIn = true;

        if (byId('rememberMe').checked) {
          localStorage.setItem('rememberedUsername', username);
        } else {
          localStorage.removeItem('rememberedUsername');
        }

        const displayName = username.charAt(0).toUpperCase() + username.slice(1);
        state.config.user_name = displayName;
        updateUserDisplay(displayName);

        clearLoginError();
        showSuccessNotification('Login berhasil! Selamat datang.');

        setTimeout(() => {
          showDashboard();
          byId('loginForm').reset();
          loginButton.disabled = false;
          loginButton.textContent = 'Masuk';

          // Render UI after login
          renderCVTable();
          renderProfileCards();
        }, 700);
      } else {
        showLoginError('Username atau password tidak sesuai. Coba dengan admin / admin123');
        loginButton.disabled = false;
        loginButton.textContent = 'Masuk';
      }
    }, 600);
  }

  function logout() {
    state.isLoggedIn = false;
    byId('loginForm').reset();
    clearLoginError();
    showLogin();
  }

  /* =========================
   * Navigation & Layout
   * ========================= */
  function switchSection(sectionId) {
    // Toggle content
    qsa('.content-section').forEach((sec) => sec.classList.remove('active'));
    const activeSection = byId(sectionId);
    if (activeSection) activeSection.classList.add('active');

    // Toggle nav active
    qsa('nav[aria-label="Navigasi Utama"] button[data-section]').forEach((btn) => {
      const isActive = btn.dataset.section === sectionId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-current', isActive ? 'page' : 'false');
    });

    // Update header text
    const meta = SECTION_META[sectionId];
    if (meta) {
      byId('welcomeTitle').textContent = meta.title;
      byId('headerSubtitle').textContent = meta.subtitle;
    }
  }

  function toggleSidebar() {
    byId('sidebar').classList.toggle('sidebar-collapsed');
  }

  /* =========================
   * Review CV (cards)
   * ========================= */
  function ensureCvSeed() {
    if (state.cv.profiles.length > 0) return;

    state.cv.profiles = seedProfiles.map((p) => ({
      id: p.id,
      nama: p.name,
      jabatan: p.jabatan,
      avatar: p.avatar,
      color: p.color,
      cvFile: null,
      cvUrl: null,
      fotoFile: null,
      fotoUrl: null,
      createdAt: new Date().toISOString()
    }));
  }

  function getFilteredCvProfiles() {
    const q = byId('searchInput').value.trim().toLowerCase();
    if (!q) return state.cv.profiles;

    return state.cv.profiles.filter((p) => {
      const nama = (p.nama || '').toLowerCase();
      const jabatan = (p.jabatan || '').toLowerCase();
      return nama.includes(q) || jabatan.includes(q);
    });
  }

  function renderProfileCards() {
    const container = byId('profilesGrid');
    if (!container) return;

    const list = getFilteredCvProfiles();
    if (list.length === 0) {
      container.innerHTML = `
        <div class="col-span-full text-center py-12 text-slate-500">
          <p class="text-sm">Tidak ada profil yang cocok.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list
      .map((p) => {
        const canOpenCv = Boolean(p.cvUrl);
        const canOpenFoto = Boolean(p.fotoUrl);
        return `
          <article class="profile-card card bg-white rounded-2xl p-6 border border-slate-100">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${escapeHtml(p.color)} flex items-center justify-center text-white text-xl font-bold">
                ${escapeHtml((p.avatar || (p.nama || 'A').charAt(0)).toUpperCase())}
              </div>
              <div class="min-w-0">
                <h3 class="font-bold text-slate-800 truncate">${escapeHtml(p.nama)}</h3>
                <p class="text-sm text-slate-500 truncate">${escapeHtml(p.jabatan)}</p>
              </div>
            </div>

            <div class="flex gap-2">
              <button type="button"
                class="flex-1 px-3 py-2 rounded-lg text-sm font-medium ${canOpenCv ? 'bg-indigo-500 hover:bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400 cursor-not-allowed'} transition-colors"
                data-action="open-cv"
                data-id="${p.id}"
                ${canOpenCv ? '' : 'disabled'}
              >
                Lihat CV
              </button>
              <button type="button"
                class="flex-1 px-3 py-2 rounded-lg text-sm font-medium ${canOpenFoto ? 'bg-slate-800 hover:bg-slate-900 text-white' : 'bg-slate-100 text-slate-400 cursor-not-allowed'} transition-colors"
                data-action="open-foto"
                data-id="${p.id}"
                ${canOpenFoto ? '' : 'disabled'}
              >
                Lihat Foto
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function openCvFromCard(profileId) {
    const profile = state.cv.profiles.find((p) => String(p.id) === String(profileId));
    if (!profile?.cvUrl) return;
    window.open(profile.cvUrl, '_blank', 'noopener,noreferrer');
  }

  function openFotoFromCard(profileId) {
    const profile = state.cv.profiles.find((p) => String(p.id) === String(profileId));
    if (!profile?.fotoUrl) return;
    window.open(profile.fotoUrl, '_blank', 'noopener,noreferrer');
  }

  /* =========================
   * Dashboard Data
   * ========================= */
  function isDashboardRow(row) {
    const keys = ['hsh', 'fungsi', 'departemen', 'position', 'prl_organisasi', 'company_home'];
    return keys.some((k) => String(row?.[k] ?? '').trim() !== '');
  }

  function isHistoryRow(row) {
    const keys = ['perusahaan', 'posisi', 'posisi_kerja', 'tanggal_mulai', 'tanggal_akhir', 'status'];
    return keys.some((k) => String(row?.[k] ?? '').trim() !== '');
  }

  function updateDashboardStats() {
    byId('totalDataCount').textContent = String(state.dashboard.allData.length);
    byId('displayedDataCount').textContent = String(state.dashboard.filteredData.length);

    const activeFilterCount =
      filterColumns.reduce((count, col) => count + (byId(col.id)?.value ? 1 : 0), 0) +
      (byId('dashboardSearchInput').value.trim() ? 1 : 0);

    byId('activeFilterCount').textContent = String(activeFilterCount);
  }

  function getDashboardSearchableText(row) {
    const fields = [
      row.hsh,
      row.nama,
      row.name,
      row.nama_lengkap,
      row.fungsi,
      row.departemen,
      row.position,
      row.prl_organisasi,
      row.company_home,
      row.institusi,
      row.jurusan,
      row.usia,
      row.masa_kerja
    ];
    return fields.map((v) => String(v ?? '')).join(' ').toLowerCase();
  }

  function applyFiltersAndSearch() {
    const searchQ = byId('dashboardSearchInput').value.trim().toLowerCase();

    const activeFilters = filterColumns.reduce((acc, col) => {
      const el = byId(col.id);
      const val = (el?.value ?? '').trim();
      if (val) acc[col.key] = val;
      return acc;
    }, {});

    state.dashboard.filteredData = state.dashboard.allData.filter((row) => {
      // filters
      for (const [key, val] of Object.entries(activeFilters)) {
        if (String(row?.[key] ?? '').trim() !== val) return false;
      }
      // search
      if (searchQ) {
        const blob = getDashboardSearchableText(row);
        if (!blob.includes(searchQ)) return false;
      }
      return true;
    });

    renderDashboardTable();
    renderActiveFilterTags(activeFilters, searchQ);
    updateDashboardStats();
  }

  function renderActiveFilterTags(activeFilters, searchQ) {
    const container = byId('activeFiltersTags');
    if (!container) return;

    const tags = [];

    if (searchQ) {
      tags.push({
        type: 'search',
        key: 'dashboardSearchInput',
        label: 'Search',
        value: byId('dashboardSearchInput').value.trim()
      });
    }

    for (const col of filterColumns) {
      const v = activeFilters[col.key];
      if (v) {
        tags.push({ type: 'filter', key: col.id, label: col.label, value: v });
      }
    }

    if (tags.length === 0) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = tags
      .map(
        (t) => `
        <button type="button"
          class="filter-tag px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors flex items-center gap-2"
          data-clear-type="${escapeHtml(t.type)}"
          data-clear-key="${escapeHtml(t.key)}"
        >
          <span>${escapeHtml(t.label)}: ${escapeHtml(t.value)}</span>
          <span class="text-slate-500">×</span>
        </button>
      `
      )
      .join('');
  }

  function clearAllFilters() {
    byId('dashboardSearchInput').value = '';
    filterColumns.forEach((col) => {
      const el = byId(col.id);
      if (el) el.value = '';
    });
    applyFiltersAndSearch();
  }

  function renderDashboardTable() {
    const tbody = byId('dataTableBody');
    if (!tbody) return;

    if (state.dashboard.filteredData.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="11" class="px-4 py-8 text-center text-slate-500">
            Tidak ada data yang cocok. Coba ubah filter/pencarian.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = state.dashboard.filteredData
      .map((row) => {
        const get = (k, fallback = '') => escapeHtml(String(row?.[k] ?? fallback ?? '').trim());

        return `
          <tr class="hover:bg-slate-50">
            <td class="px-4 py-3 whitespace-nowrap">${get('hsh')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('nama', get('name', get('nama_lengkap')))}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('fungsi')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('departemen')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('position')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('prl_organisasi', get('prl_org'))}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('company_home')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('institusi')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('jurusan')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('usia')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('masa_kerja')}</td>
          </tr>
        `;
      })
      .join('');
  }

  function updateFilterDropdowns() {
    for (const col of filterColumns) {
      const selectEl = byId(col.id);
      if (!selectEl) continue;

      const current = selectEl.value;
      const values = Array.from(
        new Set(
          state.dashboard.allData
            .map((row) => String(row?.[col.key] ?? '').trim())
            .filter((v) => v !== '')
        )
      ).sort((a, b) => a.localeCompare(b, 'id-ID'));

      // Keep first option (default)
      const firstOption = selectEl.querySelector('option[value=""]');
      selectEl.innerHTML = '';
      if (firstOption) selectEl.appendChild(firstOption);

      for (const v of values) {
        const opt = document.createElement('option');
        opt.value = v;
        opt.textContent = v;
        selectEl.appendChild(opt);
      }

      selectEl.value = current; // restore selection
    }
  }

  /* =========================
   * History Data
   * ========================= */
  function updateHistoryStats() {
    byId('totalHistoryCount').textContent = String(state.history.allData.length);
    byId('displayedHistoryCount').textContent = String(state.history.filteredData.length);
  }

  function getHistorySearchableText(row) {
    const fields = [row.nama, row.name, row.perusahaan, row.posisi, row.posisi_kerja, row.status];
    return fields.map((v) => String(v ?? '')).join(' ').toLowerCase();
  }

  function applyHistorySearch() {
    const q = byId('historySearchInput').value.trim().toLowerCase();
    state.history.filteredData = state.history.allData.filter((row) => {
      if (!q) return true;
      return getHistorySearchableText(row).includes(q);
    });

    renderHistoryTable();
    updateHistoryStats();
  }

  function renderHistoryTable() {
    const tbody = byId('historyTableBody');
    if (!tbody) return;

    if (state.history.filteredData.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="px-4 py-8 text-center text-slate-500">
            Tidak ada data yang cocok. Coba ubah pencarian.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = state.history.filteredData
      .map((row) => {
        const get = (k, fallback = '') => escapeHtml(String(row?.[k] ?? fallback ?? '').trim());

        return `
          <tr class="hover:bg-slate-50">
            <td class="px-4 py-3 whitespace-nowrap">${get('nama', get('name'))}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('perusahaan')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('posisi', get('posisi_kerja'))}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('tanggal_mulai')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('tanggal_akhir')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${get('status')}</td>
          </tr>
        `;
      })
      .join('');
  }

  /* =========================
   * Uploads (Excel)
   * ========================= */
  async function parseExcelToJson(file) {
    if (!file) return [];

    if (!window.XLSX) {
      throw new Error('Library XLSX belum tersedia.');
    }

    const buffer = await file.arrayBuffer();
    const data = new Uint8Array(buffer);
    const workbook = window.XLSX.read(data, { type: 'array' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = window.XLSX.utils.sheet_to_json(worksheet);

    if (!jsonData || jsonData.length === 0) return [];

    // Normalize headers to snake_case
    return jsonData.map((row) => {
      const normalized = {};
      for (const key in row) {
        const snakeKey = toSnakeCaseHeader(key);
        normalized[snakeKey] = String(row[key] ?? '').trim();
      }
      return normalized;
    });
  }

  async function tryPersistToDataSdk(rows) {
    // keep original behavior if dataSdk exists
    if (!window.dataSdk?.create) {
      return { saved: rows.length, usedSdk: false };
    }

    let successCount = 0;
    for (const item of rows) {
      try {
        const result = await window.dataSdk.create(item);
        if (result?.isOk) successCount++;
      } catch (err) {
        console.error('Error saving item:', err);
      }
    }
    return { saved: successCount, usedSdk: true };
  }

  function addUploadedFile(type, fileName, rowCount) {
    const entry = {
      id: Date.now(),
      name: fileName,
      status: 'Uploaded',
      uploadDate: formatDateTime(new Date()),
      rowCount
    };

    if (type === 'dashboard') {
      state.dashboard.uploadedFiles.push(entry);
      renderUploadedFiles();
    } else {
      state.history.uploadedFiles.push(entry);
      renderUploadedHistoryFiles();
    }
  }

  function setEmptyState(el, html) {
    if (!el) return;
    el.innerHTML = html;
  }

  async function handleFileUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const emptyState = byId('emptyStateData');
    const originalContent = emptyState.innerHTML;
    setEmptyState(emptyState, '<div class="text-center py-2"><p class="text-slate-500 text-sm">Mengupload dan memproses file...</p></div>');

    try {
      const rows = await parseExcelToJson(file);

      if (rows.length === 0) {
        setEmptyState(emptyState, '<div class="text-center py-8"><p class="text-red-500 text-sm">❌ File Excel kosong atau tidak valid</p></div>');
        setTimeout(() => setEmptyState(emptyState, originalContent), 2500);
        event.target.value = '';
        return;
      }

      const { saved, usedSdk } = await tryPersistToDataSdk(rows);

      // Fallback: if not using SDK, update state directly
      if (!usedSdk) {
        state.dashboard.allData = state.dashboard.allData.concat(rows);
        updateFilterDropdowns();
        applyFiltersAndSearch();
      }

      addUploadedFile('dashboard', file.name, saved);
      setEmptyState(emptyState, originalContent);
      event.target.value = '';
      showSuccessNotification('Dashboard data berhasil diupload.');
    } catch (error) {
      console.error('Error parsing file:', error);
      setEmptyState(emptyState, `<div class="text-center py-8"><p class="text-red-500 text-sm">❌ Terjadi kesalahan: ${escapeHtml(error.message)}</p></div>`);
      setTimeout(() => setEmptyState(emptyState, originalContent), 3000);
      event.target.value = '';
    }
  }

  async function handleHistoryFileUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const emptyState = byId('emptyStateHistory');
    const originalContent = emptyState.innerHTML;
    setEmptyState(emptyState, '<div class="text-center py-2"><p class="text-slate-500 text-sm">Mengupload dan memproses file...</p></div>');

    try {
      const rows = await parseExcelToJson(file);

      if (rows.length === 0) {
        setEmptyState(emptyState, '<div class="text-center py-8"><p class="text-red-500 text-sm">❌ File Excel kosong atau tidak valid</p></div>');
        setTimeout(() => setEmptyState(emptyState, originalContent), 2500);
        event.target.value = '';
        return;
      }

      const { saved, usedSdk } = await tryPersistToDataSdk(rows);

      // Fallback: if not using SDK, update state directly
      if (!usedSdk) {
        state.history.allData = state.history.allData.concat(rows);
        applyHistorySearch();
      }

      addUploadedFile('history', file.name, saved);
      setEmptyState(emptyState, originalContent);
      event.target.value = '';
      showSuccessNotification('History pekerjaan berhasil diupload.');
    } catch (error) {
      console.error('Error parsing file:', error);
      setEmptyState(emptyState, `<div class="text-center py-8"><p class="text-red-500 text-sm">❌ Terjadi kesalahan: ${escapeHtml(error.message)}</p></div>`);
      setTimeout(() => setEmptyState(emptyState, originalContent), 3000);
      event.target.value = '';
    }
  }

  function renderUploadedFiles() {
    const container = byId('uploadedFilesList');
    const emptyState = byId('emptyStateData');
    if (!container || !emptyState) return;

    if (state.dashboard.uploadedFiles.length === 0) {
      container.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    container.innerHTML = state.dashboard.uploadedFiles
      .map(
        (f) => `
      <div class="file-item flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl">
        <div class="min-w-0">
          <p class="font-medium text-slate-800 truncate">${escapeHtml(f.name)}</p>
          <p class="text-xs text-slate-500 mt-1">Uploaded: ${escapeHtml(f.uploadDate)} • Rows: ${escapeHtml(f.rowCount)}</p>
        </div>
        <button type="button" class="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 hover:bg-slate-100"
          data-remove-upload="dashboard" data-id="${f.id}">
          Hapus
        </button>
      </div>
    `
      )
      .join('');
  }

  function renderUploadedHistoryFiles() {
    const container = byId('uploadedHistoryFilesList');
    const emptyState = byId('emptyStateHistory');
    if (!container || !emptyState) return;

    if (state.history.uploadedFiles.length === 0) {
      container.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    container.innerHTML = state.history.uploadedFiles
      .map(
        (f) => `
      <div class="file-item flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl">
        <div class="min-w-0">
          <p class="font-medium text-slate-800 truncate">${escapeHtml(f.name)}</p>
          <p class="text-xs text-slate-500 mt-1">Uploaded: ${escapeHtml(f.uploadDate)} • Rows: ${escapeHtml(f.rowCount)}</p>
        </div>
        <button type="button" class="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 hover:bg-slate-100"
          data-remove-upload="history" data-id="${f.id}">
          Hapus
        </button>
      </div>
    `
      )
      .join('');
  }

  function removeUploadedFile(type, id) {
    if (type === 'dashboard') {
      state.dashboard.uploadedFiles = state.dashboard.uploadedFiles.filter((f) => String(f.id) !== String(id));
      renderUploadedFiles();
      return;
    }
    state.history.uploadedFiles = state.history.uploadedFiles.filter((f) => String(f.id) !== String(id));
    renderUploadedHistoryFiles();
  }

  /* =========================
   * CV Form + Table
   * ========================= */
  function getCvProfileById(id) {
    return state.cv.profiles.find((p) => String(p.id) === String(id));
  }

  function resetCvForm() {
    state.cv.form = {
      editId: null,
      nama: '',
      jabatan: '',
      cvFile: null,
      fotoFile: null
    };

    byId('cvFormNama').value = '';
    byId('cvFormJabatan').value = '';
    byId('cvFormPDF').value = '';
    byId('cvFormFoto').value = '';
    byId('cvFormPDFStatus').textContent = 'Klik untuk upload PDF';
    byId('cvFormFotoStatus').textContent = 'Klik untuk upload foto';
    byId('cvFormPreview').classList.add('hidden');
    byId('cvFormPDFPreview').classList.add('hidden');
    byId('cvFormFotoPreview').classList.add('hidden');

    hideCvFormError();
  }

  function showCvFormError(message) {
    const box = byId('cvFormError');
    const p = box?.querySelector('p');
    if (!box || !p) return;
    p.textContent = message;
    box.classList.remove('hidden');
  }

  function hideCvFormError() {
    const box = byId('cvFormError');
    if (!box) return;
    box.classList.add('hidden');
    const p = box.querySelector('p');
    if (p) p.textContent = '';
  }

  function openCVForm(editId = null) {
    const modal = byId('cvFormModal');
    if (!modal) return;

    resetCvForm();

    if (editId != null) {
      const profile = getCvProfileById(editId);
      if (profile) {
        state.cv.form.editId = profile.id;
        byId('modalTitle').textContent = 'Edit Profil CV';
        byId('cvFormNama').value = profile.nama;
        byId('cvFormJabatan').value = profile.jabatan;

        // Keep existing files (optional)
        if (profile.cvFile) {
          state.cv.form.cvFile = profile.cvFile;
          byId('cvFormPDFStatus').textContent = profile.cvFile.name;
          byId('cvFormPreview').classList.remove('hidden');
          byId('cvFormPDFPreview').classList.remove('hidden');
        }
        if (profile.fotoFile) {
          state.cv.form.fotoFile = profile.fotoFile;
          byId('cvFormFotoStatus').textContent = profile.fotoFile.name;
          byId('cvFormPreview').classList.remove('hidden');
          byId('cvFormFotoPreview').classList.remove('hidden');
        }
      }
    } else {
      byId('modalTitle').textContent = 'Tambah Profil CV';
    }

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    byId('cvFormNama').focus();
  }

  function closeCVForm() {
    const modal = byId('cvFormModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    resetCvForm();
  }

  function handleFormPDFUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    state.cv.form.cvFile = file;
    byId('cvFormPDFStatus').textContent = file.name;
    byId('cvFormPreview').classList.remove('hidden');
    byId('cvFormPDFPreview').classList.remove('hidden');
  }

  function handleFormPhotoUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    state.cv.form.fotoFile = file;
    byId('cvFormFotoStatus').textContent = file.name;
    byId('cvFormPreview').classList.remove('hidden');
    byId('cvFormFotoPreview').classList.remove('hidden');
  }

  function buildCvUrlFromFile(file, oldUrl) {
    if (!file) return null;
    if (oldUrl) URL.revokeObjectURL(oldUrl);
    return URL.createObjectURL(file);
  }

  function saveCVProfile() {
    const nama = byId('cvFormNama').value.trim();
    const jabatan = byId('cvFormJabatan').value.trim();

    if (!nama) return showCvFormError('Nama wajib diisi.');
    if (!jabatan) return showCvFormError('Jabatan wajib diisi.');

    const avatar = nama.charAt(0).toUpperCase();
    const color = GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)];

    const cvFile = state.cv.form.cvFile;
    const fotoFile = state.cv.form.fotoFile;

    if (state.cv.form.editId != null) {
      const existing = getCvProfileById(state.cv.form.editId);
      if (!existing) return showCvFormError('Data profil tidak ditemukan.');

      existing.nama = nama;
      existing.jabatan = jabatan;

      // Update files only if user chose new ones
      if (cvFile && cvFile !== existing.cvFile) {
        existing.cvFile = cvFile;
        existing.cvUrl = buildCvUrlFromFile(cvFile, existing.cvUrl);
      }
      if (fotoFile && fotoFile !== existing.fotoFile) {
        existing.fotoFile = fotoFile;
        existing.fotoUrl = buildCvUrlFromFile(fotoFile, existing.fotoUrl);
      }

      // Keep avatar/color stable unless empty
      if (!existing.avatar) existing.avatar = avatar;
      if (!existing.color) existing.color = color;

      showSuccessNotification('Profil berhasil diperbarui.');
    } else {
      const id = Date.now();
      const profile = {
        id,
        nama,
        jabatan,
        avatar,
        color,
        cvFile: cvFile || null,
        cvUrl: cvFile ? buildCvUrlFromFile(cvFile, null) : null,
        fotoFile: fotoFile || null,
        fotoUrl: fotoFile ? buildCvUrlFromFile(fotoFile, null) : null,
        createdAt: new Date().toISOString()
      };

      state.cv.profiles.unshift(profile);
      showSuccessNotification('Profil berhasil ditambahkan.');
    }

    closeCVForm();
    renderCVTable();
    renderProfileCards();
  }

  function deleteCvProfile(id) {
    const profile = getCvProfileById(id);
    if (profile?.cvUrl) URL.revokeObjectURL(profile.cvUrl);
    if (profile?.fotoUrl) URL.revokeObjectURL(profile.fotoUrl);

    state.cv.profiles = state.cv.profiles.filter((p) => String(p.id) !== String(id));
    renderCVTable();
    renderProfileCards();
    showSuccessNotification('Profil dihapus.');
  }

  function renderCVTable() {
    const tbody = byId('cvTableBody');
    const emptyState = byId('emptyCVState');
    if (!tbody || !emptyState) return;

    if (state.cv.profiles.length === 0) {
      tbody.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    tbody.innerHTML = state.cv.profiles
      .map((p, idx) => {
        const pdfBtn = p.cvUrl
          ? `<button type="button" class="text-indigo-600 hover:text-indigo-800 font-medium" data-action="view-cv" data-id="${p.id}">Lihat</button>`
          : `<span class="text-slate-300">-</span>`;

        const fotoBtn = p.fotoUrl
          ? `<button type="button" class="text-slate-700 hover:text-slate-900 font-medium" data-action="view-foto" data-id="${p.id}">Lihat</button>`
          : `<span class="text-slate-300">-</span>`;

        return `
          <tr class="hover:bg-slate-50">
            <td class="px-4 py-3">${idx + 1}</td>
            <td class="px-4 py-3 whitespace-nowrap">${escapeHtml(p.nama)}</td>
            <td class="px-4 py-3 whitespace-nowrap">${escapeHtml(p.jabatan)}</td>
            <td class="px-4 py-3 text-center">${pdfBtn}</td>
            <td class="px-4 py-3 text-center">${fotoBtn}</td>
            <td class="px-4 py-3">
              <div class="flex items-center justify-center gap-2">
                <button type="button" class="px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-medium" data-action="edit-cv" data-id="${p.id}">
                  Edit
                </button>
                <button type="button" class="px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-medium" data-action="delete-cv" data-id="${p.id}">
                  Hapus
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function viewCvFromTable(id) {
    const profile = getCvProfileById(id);
    if (!profile?.cvUrl) return;
    window.open(profile.cvUrl, '_blank', 'noopener,noreferrer');
  }

  function viewFotoFromTable(id) {
    const profile = getCvProfileById(id);
    if (!profile?.fotoUrl) return;
    window.open(profile.fotoUrl, '_blank', 'noopener,noreferrer');
  }

  /* =========================
   * Data SDK (kept)
   * ========================= */
  const dataHandler = {
    onDataChanged(data) {
      const list = Array.isArray(data) ? data : [];
      state.dashboard.allData = list.filter(isDashboardRow);
      state.history.allData = list.filter(isHistoryRow);

      // keep derived filtered in sync
      updateFilterDropdowns();
      applyFiltersAndSearch();
      applyHistorySearch();
    }
  };

  async function initializeDataSDK() {
    if (!window.dataSdk?.init) return;
    try {
      const result = await window.dataSdk.init(dataHandler);
      if (!result?.isOk) console.error('Failed to initialize data SDK');
    } catch (err) {
      console.error('Failed to initialize data SDK', err);
    }
  }

  /* =========================
   * Event bindings
   * ========================= */
  function bindEvents() {
    // Auth
    byId('loginForm').addEventListener('submit', handleLoginSubmit);
    byId('togglePasswordBtn').addEventListener('click', togglePasswordVisibility);
    byId('logoutBtn').addEventListener('click', logout);

    // Nav (event delegation)
    const nav = qs('nav[aria-label="Navigasi Utama"]');
    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-section]');
      if (!btn) return;
      switchSection(btn.dataset.section);
    });

    // Sidebar toggle
    byId('toggleSidebarBtn').addEventListener('click', toggleSidebar);

    // Review CV search + actions
    byId('searchInput').addEventListener('input', renderProfileCards);
    byId('profilesGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;

      if (action === 'open-cv') openCvFromCard(id);
      if (action === 'open-foto') openFotoFromCard(id);
    });

    // Dashboard search/filters
    byId('dashboardSearchInput').addEventListener('input', applyFiltersAndSearch);
    filterColumns.forEach((col) => byId(col.id).addEventListener('change', applyFiltersAndSearch));
    byId('clearAllFiltersBtn').addEventListener('click', clearAllFilters);

    byId('activeFiltersTags').addEventListener('click', (e) => {
      const tagBtn = e.target.closest('button[data-clear-type]');
      if (!tagBtn) return;

      const type = tagBtn.dataset.clearType;
      const key = tagBtn.dataset.clearKey;

      if (type === 'search') {
        byId(key).value = '';
      } else if (type === 'filter') {
        const el = byId(key);
        if (el) el.value = '';
      }
      applyFiltersAndSearch();
    });

    // History search
    byId('historySearchInput').addEventListener('input', applyHistorySearch);

    // File uploads
    byId('excelFile').addEventListener('change', handleFileUpload);
    byId('excelHistoryFile').addEventListener('change', handleHistoryFileUpload);

    // Uploaded file list actions (remove)
    byId('uploadedFilesList').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-remove-upload]');
      if (!btn) return;
      removeUploadedFile(btn.dataset.removeUpload, btn.dataset.id);
    });
    byId('uploadedHistoryFilesList').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-remove-upload]');
      if (!btn) return;
      removeUploadedFile(btn.dataset.removeUpload, btn.dataset.id);
    });

    // CV modal
    byId('openCVFormBtn').addEventListener('click', () => openCVForm());
    byId('cvFormModal').addEventListener('click', (e) => {
      const closer = e.target.closest('[data-close-modal="true"]');
      if (closer) closeCVForm();
    });
    byId('cvFormPDF').addEventListener('change', handleFormPDFUpload);
    byId('cvFormFoto').addEventListener('change', handleFormPhotoUpload);
    byId('saveCVProfileBtn').addEventListener('click', saveCVProfile);

    // CV table actions
    byId('cvTableBody').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;

      if (action === 'view-cv') viewCvFromTable(id);
      if (action === 'view-foto') viewFotoFromTable(id);
      if (action === 'edit-cv') openCVForm(id);
      if (action === 'delete-cv') deleteCvProfile(id);
    });

    // Account form (prevent reload)
    byId('accountForm').addEventListener('submit', (e) => {
      e.preventDefault();
      showSuccessNotification('Perubahan akun disimpan (demo).');
    });
    byId('accountCancelBtn').addEventListener('click', () => {
      showSuccessNotification('Dibatalkan (demo).');
    });

    // ESC to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !byId('cvFormModal').classList.contains('hidden')) {
        closeCVForm();
      }
    });
  }

  /* =========================
   * Init
   * ========================= */
  async function init() {
    ensureCvSeed();
    bindEvents();
    checkRememberedUsername();
    updateUserDisplay(state.config.user_name);

    // Initial render
    renderProfileCards();
    renderCVTable();
    renderUploadedFiles();
    renderUploadedHistoryFiles();
    applyFiltersAndSearch();
    applyHistorySearch();

    // default section
    switchSection('review-cv');

    // Data SDK init (if available)
    await initializeDataSDK();
  }

  document.addEventListener('DOMContentLoaded', init);
})();

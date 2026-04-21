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
    { key: 'hsh', label: 'HSH', id: 'filter_hsh' },
    { key: 'fungsi', label: 'Fungsi', id: 'filter_fungsi' },
    { key: 'departemen', label: 'Departemen', id: 'filter_departemen' },
    { key: 'position', label: 'Position', id: 'filter_position' },
    { key: 'prl_organisasi', label: 'PRL Organisasi', id: 'filter_prl_organisasi' },
    { key: 'tmt_prl_org', label: 'TMT PRL Org', id: 'filter_tmt_prl_org' },
    { key: 'lama_di_prl_org', label: 'Lama Di PRL Org', id: 'filter_lama_di_prl_org' },
    { key: 'prl_plan_comp', label: 'PRL Plan Comp', id: 'filter_prl_plan_comp' },
    { key: 'tmt_prl_plan_comp', label: 'TMT PRL Plan Comp', id: 'filter_tmt_prl_plan_comp' },
    { key: 'lama_di_prl_plan_comp', label: 'Lama Di PRL Plan Comp', id: 'filter_lama_di_prl_plan_comp' },
    { key: 'prl_bs_home', label: 'PRL BS Home', id: 'filter_prl_bs_home' },
    { key: 'tmt_prl_bs_home', label: 'TMT PRL BS Home', id: 'filter_tmt_prl_bs_home' },
    { key: 'lama_di_prl_bs_home', label: 'Lama Di PRL BS Home', id: 'filter_lama_di_prl_bs_home' },
    { key: 'company_home', label: 'Company Home', id: 'filter_company_home' },
    { key: 'tgl_lahir', label: 'Tgl. Lahir', id: 'filter_tgl_lahir' },
    { key: 'tgl_aktif', label: 'Tgl Aktif', id: 'filter_tgl_aktif' },
    { key: 'institusi', label: 'Institusi', id: 'filter_institusi' },
    { key: 'jurusan', label: 'Jurusan', id: 'filter_jurusan' },
    { key: 'smk_n3', label: 'SMK N-3', id: 'filter_smk_n3' },
    { key: 'smk_n2', label: 'SMK N-2', id: 'filter_smk_n2' },
    { key: 'smk_n1', label: 'SMK N-1', id: 'filter_smk_n1' },
    { key: 'usia', label: 'Usia', id: 'filter_usia' },
    { key: 'masa_kerja', label: 'Masa Kerja', id: 'filter_masa_kerja' },
    { key: 'tgl_mppk', label: 'Tgl MPPK', id: 'filter_tgl_mppk' },
    { key: 'tahun_mppk', label: 'Tahun MPPK', id: 'filter_tahun_mppk' },
    { key: 'tgl_phk', label: 'Tgl PHK', id: 'filter_tgl_phk' },
    { key: 'ratarata_smk_2_thn_terakhir', label: 'Rata-Rata SMK 2 Thn Terakhir', id: 'filter_ratarata_smk_2_thn_terakhir' },
    { key: 'ratarata_smk_3_thn_terakhir', label: 'Rata-Rata SMK 3 Thn Terakhir', id: 'filter_ratarata_smk_3_thn_terakhir' },
    { key: 'tmt_position_terakhir', label: 'TMT Position Terakhir', id: 'filter_tmt_position_terakhir' },
    { key: 'lama_di_jabatan', label: 'Lama Di Jabatan', id: 'filter_lama_di_jabatan' }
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

        // Show actual photo if available, else gradient initial
        const avatarHtml = p.fotoUrl
          ? `<img src="${escapeHtml(p.fotoUrl)}" alt="${escapeHtml(p.nama)}" class="w-14 h-14 rounded-2xl object-cover" />`
          : `<div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${escapeHtml(p.color)} flex items-center justify-center text-white text-xl font-bold">
               ${escapeHtml((p.avatar || (p.nama || 'A').charAt(0)).toUpperCase())}
             </div>`;

        return `
          <article class="profile-card card bg-white rounded-2xl p-6 border border-slate-100">
            <div class="flex items-center gap-4 mb-4">
              ${avatarHtml}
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
                Lihat DRHS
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

  /** Collect all unique keys from dashboard data, preserving insertion order */
  function getDashboardColumns() {
    const seen = new Set();
    const cols = [];
    for (const row of state.dashboard.allData) {
      for (const key of Object.keys(row)) {
        if (!seen.has(key)) {
          seen.add(key);
          cols.push(key);
        }
      }
    }
    return cols;
  }

  function updateDashboardStats() {
    byId('totalDataCount').textContent = String(state.dashboard.allData.length);
    byId('displayedDataCount').textContent = String(state.dashboard.filteredData.length);

    const activeFilterCount =
      getActiveFilterEntries().length +
      (byId('dashboardSearchInput').value.trim() ? 1 : 0);

    byId('activeFilterCount').textContent = String(activeFilterCount);
  }

  function getDashboardSearchableText(row) {
    return Object.values(row).map((v) => String(v ?? '')).join(' ').toLowerCase();
  }

  /** Get active filter selections: [{key, values: [...]}] */
  function getActiveFilterEntries() {
    const entries = [];
    for (const col of filterColumns) {
      const checked = document.querySelectorAll(`#accordion_${col.key} input[type="checkbox"]:checked`);
      if (checked.length > 0) {
        entries.push({ key: col.key, label: col.label, values: Array.from(checked).map(cb => cb.value) });
      }
    }
    return entries;
  }

  function applyFiltersAndSearch() {
    const searchQ = byId('dashboardSearchInput').value.trim().toLowerCase();
    const activeEntries = getActiveFilterEntries();

    state.dashboard.filteredData = state.dashboard.allData.filter((row) => {
      // checkbox filters (multi-select)
      for (const entry of activeEntries) {
        const rowVal = String(row?.[entry.key] ?? '').trim();
        if (!entry.values.includes(rowVal)) return false;
      }
      // search
      if (searchQ) {
        if (!getDashboardSearchableText(row).includes(searchQ)) return false;
      }
      return true;
    });

    renderDashboardTable();
    renderActiveFilterTags(activeEntries, searchQ);
    updateDashboardStats();
  }

  function renderActiveFilterTags(activeEntries, searchQ) {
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

    for (const entry of activeEntries) {
      const display = entry.values.length <= 2 ? entry.values.join(', ') : `${entry.values.length} selected`;
      tags.push({ type: 'filter', key: entry.key, label: entry.label, value: display });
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
    document.querySelectorAll('#filterAccordions input[type="checkbox"]').forEach(cb => { cb.checked = false; });
    applyFiltersAndSearch();
  }

  /** Render accordion filter items into #filterAccordions */
  function renderFilterAccordions() {
    const container = byId('filterAccordions');
    if (!container) return;

    container.innerHTML = filterColumns.map((col) => `
      <div class="filter-accordion" id="accordion_${escapeHtml(col.key)}">
        <button type="button" class="filter-accordion-toggle w-full flex items-center justify-between px-4 py-3 text-left hover:bg-slate-50 transition-colors" data-accordion-key="${escapeHtml(col.key)}">
          <span class="text-sm font-semibold text-slate-800 uppercase tracking-wide">${escapeHtml(col.label)}</span>
          <svg class="w-4 h-4 text-slate-400 transition-transform accordion-chevron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>
        <div class="filter-accordion-body hidden px-4 pb-3">
          <div class="filter-checkbox-list max-h-48 overflow-y-auto space-y-1">
            <p class="text-xs text-slate-400 py-2">Upload data untuk melihat opsi filter</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  /** Toggle accordion open/close */
  function toggleAccordion(key) {
    const accordion = byId(`accordion_${key}`);
    if (!accordion) return;
    const body = accordion.querySelector('.filter-accordion-body');
    const chevron = accordion.querySelector('.accordion-chevron');
    body.classList.toggle('hidden');
    chevron.style.transform = body.classList.contains('hidden') ? '' : 'rotate(180deg)';
  }

  function renderDashboardTable() {
    const thead = byId('dashboardTableHead');
    const tbody = byId('dataTableBody');
    if (!tbody) return;

    const cols = getDashboardColumns();

    // ── Dynamic <thead> ──
    if (thead) {
      if (cols.length > 0) {
        thead.innerHTML = `<tr>${cols.map((c) =>
          `<th class="px-4 py-3 text-left font-semibold text-slate-700 whitespace-nowrap">${escapeHtml(snakeToTitleCase(c))}</th>`
        ).join('')}</tr>`;
      } else {
        thead.innerHTML = '<tr></tr>';
      }
    }

    // ── No data uploaded yet ──
    if (state.dashboard.allData.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="99" class="px-4 py-8 text-center text-slate-500">
            Belum ada data. Silakan upload file Excel di tab Account Data.
          </td>
        </tr>
      `;
      return;
    }

    // ── Search/filter returned no results ──
    if (state.dashboard.filteredData.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="99" class="px-4 py-8 text-center text-slate-500">
            Tidak ada data yang cocok. Coba ubah filter/pencarian.
          </td>
        </tr>
      `;
      return;
    }

    // ── Dynamic <tbody> ──
    tbody.innerHTML = state.dashboard.filteredData
      .map((row) => {
        const cells = cols.map((c) => {
          const formatted = formatCellValue(row?.[c], c);
          return `<td class="px-4 py-3 whitespace-nowrap">${escapeHtml(formatted)}</td>`;
        }).join('');
        return `<tr class="hover:bg-slate-50">${cells}</tr>`;
      })
      .join('');
  }

  /** Populate checkbox options inside each filter accordion from data */
  function updateFilterCheckboxes() {
    for (const col of filterColumns) {
      const accordion = byId(`accordion_${col.key}`);
      if (!accordion) continue;

      const listEl = accordion.querySelector('.filter-checkbox-list');
      if (!listEl) continue;

      // Get previously checked values
      const prevChecked = new Set(
        Array.from(accordion.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value)
      );

      const values = Array.from(
        new Set(
          state.dashboard.allData
            .map((row) => String(row?.[col.key] ?? '').trim())
            .filter((v) => v !== '')
        )
      ).sort((a, b) => a.localeCompare(b, 'id-ID'));

      if (values.length === 0) {
        listEl.innerHTML = '<p class="text-xs text-slate-400 py-2">Tidak ada data untuk filter ini</p>';
        continue;
      }

      listEl.innerHTML = values.map((v) => {
        const checked = prevChecked.has(v) ? 'checked' : '';
        return `
          <label class="flex items-center gap-2 px-1 py-1.5 rounded hover:bg-slate-50 cursor-pointer text-sm text-slate-700">
            <input type="checkbox" value="${escapeHtml(v)}" ${checked} class="rounded border-slate-300 text-indigo-500 focus:ring-indigo-200" />
            ${escapeHtml(v)}
          </label>
        `;
      }).join('');
    }
  }

  /* =========================
   * History Data (dynamic columns)
   * ========================= */

  /** Convert snake_case key to Title Case label for display */
  function snakeToTitleCase(str) {
    return String(str ?? '')
      .split('_')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
  }

  /** Collect all unique keys from history data, preserving insertion order */
  function getHistoryColumns() {
    const seen = new Set();
    const cols = [];
    for (const row of state.history.allData) {
      for (const key of Object.keys(row)) {
        if (!seen.has(key)) {
          seen.add(key);
          cols.push(key);
        }
      }
    }
    return cols;
  }

  function updateHistoryStats() {
    byId('totalHistoryCount').textContent = String(state.history.allData.length);
    byId('displayedHistoryCount').textContent = String(state.history.filteredData.length);
  }

  function getHistorySearchableText(row) {
    return Object.values(row).map((v) => String(v ?? '')).join(' ').toLowerCase();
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

  /**
   * Convert an Excel serial date number to DD/MM/YYYY string.
   * Excel serials count days since 1900-01-01 (with the Lotus 1-2-3 leap-year bug).
   */
  function excelSerialToDate(serial) {
    // 25569 = days between 1900-01-01 and 1970-01-01 (Unix epoch), adjusted for Excel bug
    const utcDays = serial - 25569;
    const date = new Date(utcDays * 86400 * 1000);
    const dd = String(date.getUTCDate()).padStart(2, '0');
    const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
    const yyyy = date.getUTCFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }

  /** Check if a column name looks like a date field */
  function isDateColumn(columnKey) {
    const k = (columnKey || '').toLowerCase();
    return k.includes('date') || k.includes('tanggal') || k.startsWith('tmt') || k.startsWith('tgl');
  }

  /**
   * Format a cell value for display.
   * - date columns (start_date, end_date, tanggal_*) → DD/MM/YYYY
   * - lama_jabatan_bulan → round to integer (month count)
   * - any other value with excessive decimals → round to 1 decimal (0,0)
   */
  function formatCellValue(value, columnKey) {
    const str = String(value ?? '').trim();
    if (str === '') return '';

    // Check if the value looks like a number (allow . and , as decimal separators)
    const normalised = str.replace(',', '.');
    const num = Number(normalised);

    if (isNaN(num) || normalised === '') return str;

    // ── Date columns: convert Excel serial number → DD/MM/YYYY ──
    if (isDateColumn(columnKey) && num > 1000 && num < 200000) {
      return excelSerialToDate(num);
    }

    // ── lama_jabatan_bulan → round to integer ──
    if (columnKey === 'lama_jabatan_bulan') {
      return String(Math.round(num));
    }

    // Only format if there are excessive decimal digits (more than 1)
    const dotIdx = normalised.indexOf('.');
    if (dotIdx === -1) return str; // integer already, keep as-is
    const decimals = normalised.length - dotIdx - 1;
    if (decimals <= 1) return str; // already 0.0 or less, keep as-is

    // Columns with exactly .0 decimals (like 5.00) → show as integer
    if (Math.abs(num - Math.round(num)) < 0.001) {
      return String(Math.round(num));
    }

    // All other long-decimal columns → round to 1 decimal place
    return num.toFixed(1).replace('.', ',');
  }

  function renderHistoryTable() {
    const thead = byId('historyTableHead');
    const tbody = byId('historyTableBody');
    if (!tbody) return;

    const cols = getHistoryColumns();

    // ── Render dynamic <thead> ──
    if (thead) {
      if (cols.length > 0) {
        thead.innerHTML = `<tr>${cols.map((c) =>
          `<th class="px-4 py-3 text-left font-semibold text-slate-700 whitespace-nowrap">${escapeHtml(snakeToTitleCase(c))}</th>`
        ).join('')}</tr>`;
      } else {
        thead.innerHTML = '<tr></tr>';
      }
    }

    // ── No data uploaded yet ──
    if (state.history.allData.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="99" class="px-4 py-8 text-center text-slate-500">
            Belum ada data. Silakan upload file Excel di tab Account Data.
          </td>
        </tr>
      `;
      return;
    }

    // ── Search returned no results ──
    if (state.history.filteredData.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="99" class="px-4 py-8 text-center text-slate-500">
            Tidak ada data yang cocok. Coba ubah pencarian.
          </td>
        </tr>
      `;
      return;
    }

    // ── Render dynamic <tbody> ──
    tbody.innerHTML = state.history.filteredData
      .map((row) => {
        const cells = cols.map((c) => {
          const formatted = formatCellValue(row?.[c], c);
          return `<td class="px-4 py-3 whitespace-nowrap">${escapeHtml(formatted)}</td>`;
        }).join('');
        return `<tr class="hover:bg-slate-50">${cells}</tr>`;
      })
      .join('');
  }

  /* =========================
   * Uploads (Excel)
   * ========================= */
  /**
   * Native CSV parser — handles quoted fields, commas inside quotes,
   * and normalises headers to snake_case via toSnakeCaseHeader().
   */
  function parseCSVNative(text) {
    if (!text || !text.trim()) return [];

    const lines = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === '"') {
        if (inQuotes && text[i + 1] === '"') {
          current += '"';
          i++; // skip escaped quote
        } else {
          inQuotes = !inQuotes;
        }
      } else if ((ch === '\n' || (ch === '\r' && text[i + 1] === '\n')) && !inQuotes) {
        lines.push(current);
        current = '';
        if (ch === '\r') i++; // skip \r in \r\n
      } else {
        current += ch;
      }
    }
    if (current.trim()) lines.push(current);
    if (lines.length < 2) return []; // need header + at least 1 data row

    const splitRow = (line) => {
      const cells = [];
      let cell = '';
      let q = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (q && line[i + 1] === '"') { cell += '"'; i++; }
          else q = !q;
        } else if (ch === ',' && !q) {
          cells.push(cell.trim());
          cell = '';
        } else {
          cell += ch;
        }
      }
      cells.push(cell.trim());
      return cells;
    };

    const headers = splitRow(lines[0]).map(toSnakeCaseHeader);
    const rows = [];

    for (let i = 1; i < lines.length; i++) {
      const values = splitRow(lines[i]);
      if (values.every((v) => v === '')) continue; // skip blank rows
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = (values[idx] ?? '').trim();
      });
      rows.push(obj);
    }
    return rows;
  }

  async function parseExcelToJson(file) {
    if (!file) return [];

    const ext = (file.name || '').split('.').pop().toLowerCase();

    // ── CSV: use native parser (no dependency) ──
    if (ext === 'csv') {
      const text = await file.text();
      return parseCSVNative(text);
    }

    // ── XLSX / XLS: requires SheetJS library ──
    if (!window.XLSX) {
      throw new Error(
        'Library XLSX belum tersedia. Pastikan koneksi internet aktif lalu refresh halaman (Ctrl+Shift+R).'
      );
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

      // Save to IndexedDB (new)
      const fileMeta = {
        id: Date.now(),
        name: file.name,
        status: 'Uploaded',
        uploadDate: formatDateTime(new Date()),
        rowCount: rows.length
      };

      if (window.DB) {
        await window.DB.saveDashboardData(fileMeta, rows);
      }

      // Fallback: if not using SDK, update state directly
      if (!usedSdk) {
        state.dashboard.allData = state.dashboard.allData.concat(rows);
        updateFilterCheckboxes();
        applyFiltersAndSearch();
      }

      state.dashboard.uploadedFiles.push(fileMeta);
      renderUploadedFiles();
      setEmptyState(emptyState, originalContent);
      event.target.value = '';
      showSuccessNotification('Dashboard data berhasil diupload dan disimpan ke Database.');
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

      // Save to IndexedDB (new)
      const fileMeta = {
        id: Date.now(),
        name: file.name,
        status: 'Uploaded',
        uploadDate: formatDateTime(new Date()),
        rowCount: rows.length
      };

      if (window.DB) {
        await window.DB.saveHistoryData(fileMeta, rows);
      }

      // Fallback: if not using SDK, update state directly
      if (!usedSdk) {
        state.history.allData = state.history.allData.concat(rows);
        applyHistorySearch();
      }

      state.history.uploadedFiles.push(fileMeta);
      renderUploadedHistoryFiles();
      setEmptyState(emptyState, originalContent);
      event.target.value = '';
      showSuccessNotification('History pekerjaan berhasil diupload dan disimpan ke Database.');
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

  async function removeUploadedFile(type, id) {
    if (type === 'dashboard') {
      state.dashboard.uploadedFiles = state.dashboard.uploadedFiles.filter((f) => String(f.id) !== String(id));
      // Remove from DB
      if (window.DB) await window.DB.deleteDashboardFile(Number(id));

      // Also remove the actual data rows associated with this file from memory
      // Note: In a real app we might want to reload from DB or filter out rows by fileId
      // For simplicity here, we'll reload from DB to ensure state consistency
      if (window.DB) {
        const dbData = await window.DB.loadAll();
        state.dashboard.allData = dbData.dashboard.data || [];
        applyFiltersAndSearch();
      }

      renderUploadedFiles();
      return;
    }

    // History
    state.history.uploadedFiles = state.history.uploadedFiles.filter((f) => String(f.id) !== String(id));
    // Remove from DB
    if (window.DB) await window.DB.deleteHistoryFile(Number(id));

    if (window.DB) {
      const dbData = await window.DB.loadAll();
      state.history.allData = dbData.history.data || [];
      applyHistorySearch();
    }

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
    byId('cvFormPDFStatus').classList.remove('text-green-600');
    byId('cvFormFotoStatus').textContent = 'Klik untuk upload foto';
    byId('cvFormFotoStatus').classList.remove('text-green-600');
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

    // Validate PDF type
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      showCvFormError('File CV harus berformat PDF.');
      event.target.value = '';
      return;
    }

    state.cv.form.cvFile = file;
    const sizeKB = (file.size / 1024).toFixed(0);
    byId('cvFormPDFStatus').textContent = `✓ ${file.name} (${sizeKB} KB)`;
    byId('cvFormPDFStatus').classList.add('text-green-600');
    byId('cvFormPreview').classList.remove('hidden');
    byId('cvFormPDFPreview').classList.remove('hidden');
    hideCvFormError();
  }

  function handleFormPhotoUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type (JPEG/JPG only)
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['jpg', 'jpeg'].includes(ext)) {
      showCvFormError('File foto harus berformat JPEG/JPG.');
      event.target.value = '';
      return;
    }

    // Validate file size (max 500KB)
    const maxSize = 500 * 1024; // 500KB
    if (file.size > maxSize) {
      const sizeKB = (file.size / 1024).toFixed(0);
      showCvFormError(`Ukuran foto maksimal 500 KB. File Anda: ${sizeKB} KB.`);
      event.target.value = '';
      return;
    }

    state.cv.form.fotoFile = file;
    const sizeKB = (file.size / 1024).toFixed(0);
    byId('cvFormFotoStatus').textContent = `✓ ${file.name} (${sizeKB} KB)`;
    byId('cvFormFotoStatus').classList.add('text-green-600');
    byId('cvFormPreview').classList.remove('hidden');
    byId('cvFormFotoPreview').classList.remove('hidden');
    hideCvFormError();
  }

  function buildCvUrlFromFile(file, oldUrl) {
    if (!file) return null;
    if (oldUrl) URL.revokeObjectURL(oldUrl);
    return URL.createObjectURL(file);
  }

  async function saveCVProfile() {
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

      // Save to DB
      if (window.DB) await window.DB.saveCvProfile(existing);

      showSuccessNotification('Profil berhasil diperbarui dan disimpan ke Database.');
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

      // Save to DB
      if (window.DB) await window.DB.saveCvProfile(profile);

      showSuccessNotification('Profil berhasil ditambahkan dan disimpan ke Database.');
    }

    closeCVForm();
    renderCVTable();
    renderProfileCards();
  }

  async function deleteCvProfile(id) {
    const profile = getCvProfileById(id);
    if (profile?.cvUrl) URL.revokeObjectURL(profile.cvUrl);
    if (profile?.fotoUrl) URL.revokeObjectURL(profile.fotoUrl);

    state.cv.profiles = state.cv.profiles.filter((p) => String(p.id) !== String(id));

    if (window.DB) await window.DB.deleteCvProfile(Number(id));

    renderCVTable();
    renderProfileCards();
    showSuccessNotification('Profil dihapus dari Database.');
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
    byId('toggleFiltersBtn').addEventListener('click', () => {
      const panel = byId('filterPanel');
      const icon = byId('toggleFiltersIcon');
      panel.classList.toggle('hidden');
      icon.style.transform = panel.classList.contains('hidden') ? '' : 'rotate(180deg)';
    });
    byId('filterAccordions').addEventListener('click', (e) => {
      const toggle = e.target.closest('.filter-accordion-toggle');
      if (toggle) toggleAccordion(toggle.dataset.accordionKey);
    });
    byId('filterAccordions').addEventListener('change', (e) => {
      if (e.target.type === 'checkbox') applyFiltersAndSearch();
    });
    byId('clearAllFiltersBtn').addEventListener('click', clearAllFilters);

    byId('activeFiltersTags').addEventListener('click', (e) => {
      const tagBtn = e.target.closest('button[data-clear-type]');
      if (!tagBtn) return;

      const type = tagBtn.dataset.clearType;
      const key = tagBtn.dataset.clearKey;

      if (type === 'search') {
        byId('dashboardSearchInput').value = '';
      } else if (type === 'filter') {
        // Uncheck all checkboxes for this filter key
        const accordion = byId(`accordion_${key}`);
        if (accordion) {
          accordion.querySelectorAll('input[type="checkbox"]').forEach(cb => { cb.checked = false; });
        }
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

    // Backup Database
    const backupBtn = byId('backupDatabaseBtn');
    if (backupBtn) {
      backupBtn.addEventListener('click', async () => {
        if (!window.DB) return;
        try {
          backupBtn.disabled = true;
          backupBtn.textContent = 'Memproses...';

          const jsonStr = await window.DB.exportToJson();
          const blob = new Blob([jsonStr], { type: 'application/json' });
          const url = URL.createObjectURL(blob);

          const a = document.createElement('a');
          a.href = url;
          a.download = 'database.json';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);

          showSuccessNotification('Database berhasil didownload. Simpan di assets/data/database.json untuk backup permanen.');
        } catch (e) {
          console.error('Export failed:', e);
          alert('Gagal mengeksport database: ' + e.message);
        } finally {
          backupBtn.disabled = false;
          backupBtn.textContent = 'Backup Database';
        }
      });
    }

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
    renderFilterAccordions();
    bindEvents();
    checkRememberedUsername();
    updateUserDisplay(state.config.user_name);

    // Load from DB
    if (window.DB) {
      try {
        console.log('Loading data from DB...');
        // Try to seed from JSON if DB is empty
        await window.DB.loadFromJson('./assets/data/database.json');

        const dbData = await window.DB.loadAll();

        // 1. Dashboard
        if (dbData.dashboard.files && dbData.dashboard.files.length > 0) {
          state.dashboard.uploadedFiles = dbData.dashboard.files;
          state.dashboard.allData = dbData.dashboard.data || [];
        }

        // 2. History
        if (dbData.history.files && dbData.history.files.length > 0) {
          state.history.uploadedFiles = dbData.history.files;
          state.history.allData = dbData.history.data || [];
        }

        // 3. CV
        if (dbData.cvProfiles && dbData.cvProfiles.length > 0) {
          state.cv.profiles = dbData.cvProfiles.map(p => {
            // Rebuild blob URLs from stored blobs
            return {
              ...p,
              cvUrl: p.cvFile ? URL.createObjectURL(p.cvFile) : null,
              fotoUrl: p.fotoFile ? URL.createObjectURL(p.fotoFile) : null
            };
          });
        }
      } catch (e) {
        console.error('Failed to load DB data', e);
        ensureCvSeed();
      }
    } else {
      ensureCvSeed();
    }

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

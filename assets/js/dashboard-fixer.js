(function() {
    'use strict';

    // 1. Ambil elemen input asli dan kloning untuk membuang listener lama yang error
    const oldInput = document.getElementById('excelFile');
    if (!oldInput) return;
    const excelInput = oldInput.cloneNode(true);
    oldInput.parentNode.replaceChild(excelInput, oldInput);

    // Helper untuk membersihkan teks (menghindari error karakter aneh)
    const clean = (val) => String(val ?? '').trim();

    // 2. Fungsi Utama pembacaan file
    excelInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(evt) {
            try {
                const data = new Uint8Array(evt.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                
                // Ambil data mentah dari Excel
                const rawData = XLSX.utils.sheet_to_json(sheet);

                if (rawData.length === 0) {
                    alert("File Excel kosong!");
                    return;
                }

                // 3. Mapping data sesuai Header di "Database Tes.xlsx" Anda
                const formattedData = rawData.map(row => ({
                    hsh: clean(row['HSH']),
                    nama: clean(row['Company Name']), // Memetakan "Name" dari Excel ke "nama"
                    fungsi: clean(row['Fungsi']),
                    departemen: clean(row['Departemen']),
                    position: clean(row['Position']),
                    prl_org: clean(row['PRL Organisasi']),
                    company_home: clean(row['Company Home']),
                    institusi: clean(row['Institusi']),
                    jurusan: clean(row['Jurusan']),
                    usia: clean(row['Usia']),
                    masa_kerja: clean(row['Masa Kerja'])
                }));

                // 4. Render ke Tabel Dashboard Data
                renderToDashboard(formattedData);
                
                // Update Angka Statistik
                if (document.getElementById('totalDataCount')) 
                    document.getElementById('totalDataCount').textContent = formattedData.length;
                if (document.getElementById('displayedDataCount')) 
                    document.getElementById('displayedDataCount').textContent = formattedData.length;

                alert("Berhasil memuat " + formattedData.length + " data ke Dashboard.");
                excelInput.value = ''; // Reset input agar bisa upload ulang
            } catch (err) {
                console.error("Gagal membaca Excel:", err);
                alert("Gagal membaca file. Pastikan format .xlsx atau .csv sudah benar.");
            }
        };
        reader.readAsArrayBuffer(file);
    });

    function renderToDashboard(dataList) {
        const tbody = document.getElementById('dataTableBody');
        if (!tbody) return;

        tbody.innerHTML = dataList.map(row => `
            <tr class="hover:bg-slate-50 border-b border-slate-100">
                <td class="px-4 py-3 whitespace-nowrap text-sm">${row.hsh}</td>
                <td class="px-4 py-3 whitespace-nowrap text-sm font-medium text-slate-800">${row.nama}</td>
                <td class="px-4 py-3 whitespace-nowrap text-sm">${row.fungsi}</td>
                <td class="px-4 py-3 whitespace-nowrap text-sm">${row.departemen}</td>
                <td class="px-4 py-3 whitespace-nowrap text-sm">${row.position}</td>
                <td class="px-4 py-3 whitespace-nowrap text-sm">${row.prl_org}</td>
                <td class="px-4 py-3 whitespace-nowrap text-sm">${row.company_home}</td>
                <td class="px-4 py-3 text-sm">${row.institusi}</td>
                <td class="px-4 py-3 text-sm">${row.jurusan}</td>
                <td class="px-4 py-3 text-sm text-center">${row.usia}</td>
                <td class="px-4 py-3 text-sm">${row.masa_kerja}</td>
            </tr>
        `).join('');
    }
})();
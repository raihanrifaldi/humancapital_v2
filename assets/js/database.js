/**
 * Human Capital Database Service
 * Handles persistence for Dashboard Data, History Data, and CV Profiles (including blobs)
 */

window.DB = (() => {
    const DB_NAME = 'HumanCapitalDB';
    const DB_VERSION = 1;
    const STORES = {
        DASHBOARD_FILES: 'dashboard_files', // { id, name, uploadDate, rowCount }
        DASHBOARD_DATA: 'dashboard_data',   // { id, fileId, ...data }
        HISTORY_FILES: 'history_files',     // { id, name, uploadDate, rowCount }
        HISTORY_DATA: 'history_data',       // { id, fileId, ...data }
        CV_PROFILES: 'cv_profiles'          // { id, name, jabatan, cvFile(Blob), fotoFile(Blob), ... }
    };

    let db = null;

    /**
     * Open database connection
     */
    function open() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                // Dashboard
                if (!db.objectStoreNames.contains(STORES.DASHBOARD_FILES)) {
                    db.createObjectStore(STORES.DASHBOARD_FILES, { keyPath: 'id' });
                }
                if (!db.objectStoreNames.contains(STORES.DASHBOARD_DATA)) {
                    const store = db.createObjectStore(STORES.DASHBOARD_DATA, { autoIncrement: true });
                    store.createIndex('fileId', 'fileId', { unique: false });
                }

                // History
                if (!db.objectStoreNames.contains(STORES.HISTORY_FILES)) {
                    db.createObjectStore(STORES.HISTORY_FILES, { keyPath: 'id' });
                }
                if (!db.objectStoreNames.contains(STORES.HISTORY_DATA)) {
                    const store = db.createObjectStore(STORES.HISTORY_DATA, { autoIncrement: true });
                    store.createIndex('fileId', 'fileId', { unique: false });
                }

                // CV
                if (!db.objectStoreNames.contains(STORES.CV_PROFILES)) {
                    db.createObjectStore(STORES.CV_PROFILES, { keyPath: 'id' });
                }
            };

            request.onsuccess = (event) => {
                db = event.target.result;
                console.log('Database opened successfully');
                resolve(db);
            };

            request.onerror = (event) => {
                console.error('Database error:', event.target.error);
                reject(event.target.error);
            };
        });
    }

    /**
     * Generic transaction helper
     */
    function transaction(storeNames, mode, callback) {
        if (!db) return Promise.reject(new Error('Database not initialized'));
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeNames, mode);
            tx.oncomplete = () => resolve();
            tx.onerror = (e) => reject(e.target.error);
            callback(tx);
        });
    }

    /* =========================
     * Dashboard Data
     * ========================= */
    async function saveDashboardData(fileMeta, rows) {
        return transaction([STORES.DASHBOARD_FILES, STORES.DASHBOARD_DATA], 'readwrite', (tx) => {
            const filesStore = tx.objectStore(STORES.DASHBOARD_FILES);
            const dataStore = tx.objectStore(STORES.DASHBOARD_DATA);

            filesStore.put(fileMeta);

            rows.forEach(row => {
                // Add fileId link
                dataStore.add({ ...row, fileId: fileMeta.id });
            });
        });
    }

    async function deleteDashboardFile(fileId) {
        // 1. Delete file meta
        // 2. Delete all rows with fileId
        return transaction([STORES.DASHBOARD_FILES, STORES.DASHBOARD_DATA], 'readwrite', (tx) => {
            const filesStore = tx.objectStore(STORES.DASHBOARD_FILES);
            filesStore.delete(fileId);

            const dataStore = tx.objectStore(STORES.DASHBOARD_DATA);
            const index = dataStore.index('fileId');
            const request = index.getAllKeys(fileId);

            request.onsuccess = () => {
                const keys = request.result;
                keys.forEach(k => dataStore.delete(k));
            };
        });
    }

    /* =========================
     * History Data
     * ========================= */
    async function saveHistoryData(fileMeta, rows) {
        return transaction([STORES.HISTORY_FILES, STORES.HISTORY_DATA], 'readwrite', (tx) => {
            const filesStore = tx.objectStore(STORES.HISTORY_FILES);
            const dataStore = tx.objectStore(STORES.HISTORY_DATA);

            filesStore.put(fileMeta);

            rows.forEach(row => {
                dataStore.add({ ...row, fileId: fileMeta.id });
            });
        });
    }

    async function deleteHistoryFile(fileId) {
        return transaction([STORES.HISTORY_FILES, STORES.HISTORY_DATA], 'readwrite', (tx) => {
            const filesStore = tx.objectStore(STORES.HISTORY_FILES);
            filesStore.delete(fileId);

            const dataStore = tx.objectStore(STORES.HISTORY_DATA);
            const index = dataStore.index('fileId');
            const request = index.getAllKeys(fileId);

            request.onsuccess = () => {
                const keys = request.result;
                keys.forEach(k => dataStore.delete(k));
            };
        });
    }

    /* =========================
     * CV Profiles
     * ========================= */
    async function saveCvProfile(profile) {
        return transaction([STORES.CV_PROFILES], 'readwrite', (tx) => {
            const store = tx.objectStore(STORES.CV_PROFILES);
            // profile object contains Blobs (cvFile, fotoFile), which IndexedDB supports directly
            store.put(profile);
        });
    }

    async function deleteCvProfile(id) {
        return transaction([STORES.CV_PROFILES], 'readwrite', (tx) => {
            const store = tx.objectStore(STORES.CV_PROFILES);
            store.delete(id);
        });
    }

    /* =========================
     * Load All Data
     * ========================= */
    async function loadAll() {
        if (!db) await open();

        const result = {
            dashboard: { files: [], data: [] },
            history: { files: [], data: [] },
            cvProfiles: []
        };

        const getAll = (storeName) => {
            return new Promise((resolve, reject) => {
                const tx = db.transaction(storeName, 'readonly');
                const store = tx.objectStore(storeName);
                const req = store.getAll();
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error);
            });
        };

        try {
            const [dFiles, dData, hFiles, hData, cv] = await Promise.all([
                getAll(STORES.DASHBOARD_FILES),
                getAll(STORES.DASHBOARD_DATA),
                getAll(STORES.HISTORY_FILES),
                getAll(STORES.HISTORY_DATA),
                getAll(STORES.CV_PROFILES)
            ]);

            result.dashboard.files = dFiles;
            result.dashboard.data = dData; // Note: contains fileId used for filtering/deletion logic if needed, but display logic usually ignores it
            result.history.files = hFiles;
            result.history.data = hData;
            result.cvProfiles = cv;

        } catch (err) {
            console.error('Error loading data from DB:', err);
        }

        return result;
    }

    /* =========================
     * JSON Export / Import
     * ========================= */

    /**
     * Helper to convert Blob to Base64
     */
    function blobToBase64(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result); // content is base64 string
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    }

    /**
     * Helper to convert Base64 to Blob
     */
    async function base64ToBlob(base64) {
        const res = await fetch(base64);
        return await res.blob();
    }

    async function exportToJson() {
        const data = await loadAll();

        // Convert Blobs in CV profiles to Base64 for JSON storage
        const profilesWithBase64 = await Promise.all(data.cvProfiles.map(async (p) => {
            const pCopy = { ...p };
            if (p.cvFile instanceof Blob) {
                pCopy.cvFileBase64 = await blobToBase64(p.cvFile);
                delete pCopy.cvFile; // remove blob object
            }
            if (p.fotoFile instanceof Blob) {
                pCopy.fotoFileBase64 = await blobToBase64(p.fotoFile);
                delete pCopy.fotoFile;
            }
            // Remove runtime URLs
            delete pCopy.cvUrl;
            delete pCopy.fotoUrl;
            return pCopy;
        }));

        const exportData = {
            meta: {
                version: DB_VERSION,
                created_at: new Date().toISOString(),
                source: 'Human Capital Helper'
            },
            dashboard: {
                files: data.dashboard.files,
                data: data.dashboard.data
            },
            history: {
                files: data.history.files,
                data: data.history.data
            },
            cvProfiles: profilesWithBase64
        };

        return JSON.stringify(exportData, null, 2);
    }

    async function loadFromJson(urlOrObject) {
        let jsonData;

        try {
            if (typeof urlOrObject === 'string') {
                const res = await fetch(urlOrObject);
                if (!res.ok) throw new Error('Failed to fetch JSON DB');
                jsonData = await res.json();
            } else {
                jsonData = urlOrObject;
            }
        } catch (e) {
            console.error('Initial JSON load failed:', e);
            return false;
        }

        if (!jsonData) return false;

        // Check if we already have data.
        const currentData = await loadAll();
        const hasData = currentData.dashboard.files.length > 0 || currentData.cvProfiles.length > 0;

        // Only auto-load from file if DB is completely empty (first run)
        if (hasData) {
            console.log('DB already has data, skipping JSON seed.');
            return false;
        }

        console.log('Seeding DB from JSON...');

        await transaction([STORES.DASHBOARD_FILES, STORES.DASHBOARD_DATA, STORES.HISTORY_FILES, STORES.HISTORY_DATA, STORES.CV_PROFILES], 'readwrite', async (tx) => {
            // Dashboard
            const dfStore = tx.objectStore(STORES.DASHBOARD_FILES);
            const ddStore = tx.objectStore(STORES.DASHBOARD_DATA);

            jsonData.dashboard?.files?.forEach(f => dfStore.put(f));
            jsonData.dashboard?.data?.forEach(d => ddStore.put(d));

            // History
            const hfStore = tx.objectStore(STORES.HISTORY_FILES);
            const hdStore = tx.objectStore(STORES.HISTORY_DATA);

            jsonData.history?.files?.forEach(f => hfStore.put(f));
            jsonData.history?.data?.forEach(d => hdStore.put(d));

            // CV
            const cvStore = tx.objectStore(STORES.CV_PROFILES);

            if (jsonData.cvProfiles) {
                for (const p of jsonData.cvProfiles) {
                    const pRestored = { ...p };
                    // Restore Blobs
                    if (p.cvFileBase64) {
                        pRestored.cvFile = await base64ToBlob(p.cvFileBase64);
                        delete pRestored.cvFileBase64;
                    }
                    if (p.fotoFileBase64) {
                        pRestored.fotoFile = await base64ToBlob(p.fotoFileBase64);
                        delete pRestored.fotoFileBase64;
                    }
                    cvStore.put(pRestored);
                }
            }
        });

        return true;
    }

    // Public API
    return {
        open,
        saveDashboardData,
        deleteDashboardFile,
        saveHistoryData,
        deleteHistoryFile,
        saveCvProfile,
        deleteCvProfile,
        loadAll,
        exportToJson,
        loadFromJson
    };
})();

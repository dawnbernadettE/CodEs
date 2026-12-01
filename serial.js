/**
 * serial.js
 * Procedural Paradigm — file I/O for persistence and export.
 * Handles JSON (binary-equivalent structured storage) and CSV export.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { Student, SUBJECT_NAMES } = require('./StudentDB');

/**
 * Save the full database to a JSON file.
 * @param {import('./StudentDB').StudentDB} db
 * @param {string} filepath
 * @returns {{ ok: boolean, message: string }}
 */
function saveDB(db, filepath) {
    try {
        const data = JSON.stringify(db.records.map(s => s.toJSON()), null, 2);
        fs.writeFileSync(filepath, data, 'utf8');
        return { ok: true, message: `Saved ${db.count} record(s) to "${filepath}".` };
    } catch (err) {
        return { ok: false, message: `Save failed: ${err.message}` };
    }
}

/**
 * Load the database from a JSON file.
 * Returns the number of records loaded, or -1 on error.
 * @param {import('./StudentDB').StudentDB} db
 * @param {string} filepath
 * @returns {{ ok: boolean, message: string, count?: number }}
 */
function loadDB(db, filepath) {
    if (!fs.existsSync(filepath)) {
        return { ok: false, message: `File "${filepath}" does not exist.` };
    }
    try {
        const raw  = fs.readFileSync(filepath, 'utf8');
        const arr  = JSON.parse(raw);

        if (!Array.isArray(arr)) throw new Error('Invalid format: expected an array.');

        db.records = arr.map(obj => Student.fromJSON(obj));
        return { ok: true, message: `Loaded ${db.count} record(s).`, count: db.count };
    } catch (err) {
        return { ok: false, message: `Load failed: ${err.message}` };
    }
}

/**
 * Export the database to a CSV file.
 * @param {import('./StudentDB').StudentDB} db
 * @param {string} filepath
 * @returns {{ ok: boolean, message: string }}
 */
function exportCSV(db, filepath) {
    try {
        const header = ['ID', 'Name', ...SUBJECT_NAMES, 'GWA', 'Status'].join(',');

        const rows = db.records.map(s => [
            s.id,
            `"${s.name.replace(/"/g, '""')}"`,   // quote names that may contain commas
            ...s.grades.map(g => g.toFixed(2)),
            s.gwa.toFixed(2),
            s.isPassing() ? 'PASS' : 'FAIL'
        ].join(','));

        fs.writeFileSync(filepath, [header, ...rows].join('\n'), 'utf8');
        return { ok: true, message: `Exported ${db.count} record(s) to "${filepath}".` };
    } catch (err) {
        return { ok: false, message: `Export failed: ${err.message}` };
    }
}

module.exports = { saveDB, loadDB, exportCSV };

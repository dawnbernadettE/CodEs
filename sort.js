/**
 * sort.js
 * Functional Paradigm — pure sort functions.
 * Each returns a NEW sorted array; the original is never mutated.
 */

'use strict';

/**
 * Sort A–Z by student name.
 * @param {import('./StudentDB').Student[]} records
 * @returns {import('./StudentDB').Student[]}
 */
function sortByName(records) {
    return [...records].sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Sort ascending by student ID (lexicographic).
 * @param {import('./StudentDB').Student[]} records
 * @returns {import('./StudentDB').Student[]}
 */
function sortById(records) {
    return [...records].sort((a, b) => a.id.localeCompare(b.id));
}

/**
 * Sort descending by GWA (highest first).
 * @param {import('./StudentDB').Student[]} records
 * @returns {import('./StudentDB').Student[]}
 */
function sortByGWA(records) {
    return [...records].sort((a, b) => b.gwa - a.gwa);
}

/**
 * Sort descending by a specific subject grade (highest first).
 * @param {import('./StudentDB').Student[]} records
 * @param {number} subjectIndex  - 0-based index into grades[]
 * @returns {import('./StudentDB').Student[]}
 */
function sortBySubject(records, subjectIndex) {
    return [...records].sort((a, b) => b.grades[subjectIndex] - a.grades[subjectIndex]);
}

module.exports = { sortByName, sortById, sortByGWA, sortBySubject };

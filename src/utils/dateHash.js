/**
 * Generates a deterministic hash from a date string (YYYY-MM-DD)
 * @param {string} dateString - Date in YYYY-MM-DD format
 * @returns {number} - Hash value
 */
function hashDate(dateString) {
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    const char = dateString.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

/**
 * Gets today's date in YYYY-MM-DD format
 * @returns {string} - Today's date string
 */
function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

module.exports = {
  hashDate,
  getTodayDateString
};


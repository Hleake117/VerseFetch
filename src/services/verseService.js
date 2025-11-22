const bibleVerses = require('../data/bible-verses.json');
const quotes = require('../data/quotes.json');
const { hashDate, getTodayDateString } = require('../utils/dateHash');

// In-memory cache for verse of the day
let verseOfTheDayCache = {
  date: null,
  item: null
};

/**
 * Get all items (verses and quotes combined)
 * @returns {Array} - Combined array of all items
 */
function getAllItems() {
  return [...bibleVerses, ...quotes];
}

/**
 * Get items filtered by type
 * @param {string} type - 'bible' or 'quote'
 * @returns {Array} - Filtered array of items
 */
function getItemsByType(type) {
  if (type === 'bible') {
    return bibleVerses;
  } else if (type === 'quote') {
    return quotes;
  }
  return [];
}

/**
 * Get a random item from the specified pool
 * @param {Array} items - Array of items to choose from
 * @returns {Object|null} - Random item or null if array is empty
 */
function getRandomItem(items) {
  if (!items || items.length === 0) {
    return null;
  }
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex];
}

/**
 * Format a verse/quote item for API response
 * @param {Object} item - Verse or quote object
 * @returns {Object} - Formatted response object
 */
function formatItemResponse(item) {
  const response = {
    type: item.type,
    text: item.text
  };

  if (item.type === 'bible') {
    response.reference = item.reference;
    response.translation = item.translation;
    response.author = null;
  } else if (item.type === 'quote') {
    response.author = item.author;
    response.reference = null;
  }

  return response;
}

/**
 * Get verse of the day (deterministic based on date)
 * Uses caching to avoid recomputing for the same date
 * @returns {Object} - Verse/quote of the day with date
 */
function getVerseOfTheDay() {
  const today = getTodayDateString();

  // Check cache
  if (verseOfTheDayCache.date === today && verseOfTheDayCache.item) {
    return {
      date: today,
      ...formatItemResponse(verseOfTheDayCache.item)
    };
  }

  // Compute new verse of the day
  const allItems = getAllItems();
  const dateHash = hashDate(today);
  const index = dateHash % allItems.length;
  const selectedItem = allItems[index];

  // Update cache
  verseOfTheDayCache = {
    date: today,
    item: selectedItem
  };

  return {
    date: today,
    ...formatItemResponse(selectedItem)
  };
}

module.exports = {
  getAllItems,
  getItemsByType,
  getRandomItem,
  formatItemResponse,
  getVerseOfTheDay
};


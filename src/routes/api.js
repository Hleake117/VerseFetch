const express = require('express');
const router = express.Router();
const verseService = require('../services/verseService');

/**
 * GET /api/v1/random
 * Returns a random verse or quote
 * Query params:
 *   - type (optional): 'bible' or 'quote'
 */
router.get('/random', (req, res) => {
  try {
    const { type } = req.query;

    // Validate type if provided
    if (type && type !== 'bible' && type !== 'quote') {
      return res.status(400).json({
        error: `Invalid type parameter. Must be 'bible' or 'quote', received: '${type}'`
      });
    }

    // Get items based on type filter
    const items = type ? verseService.getItemsByType(type) : verseService.getAllItems();

    // Get random item
    const randomItem = verseService.getRandomItem(items);

    if (!randomItem) {
      return res.status(500).json({
        error: 'Internal server error.'
      });
    }

    // Format and return response
    const response = verseService.formatItemResponse(randomItem);
    res.json(response);
  } catch (error) {
    console.error('Error in /random endpoint:', error);
    res.status(500).json({
      error: 'Internal server error.'
    });
  }
});

/**
 * GET /api/v1/verse-of-the-day
 * Returns a deterministic verse/quote for the current day
 */
router.get('/verse-of-the-day', (req, res) => {
  try {
    const response = verseService.getVerseOfTheDay();
    res.json(response);
  } catch (error) {
    console.error('Error in /verse-of-the-day endpoint:', error);
    res.status(500).json({
      error: 'Internal server error.'
    });
  }
});

module.exports = router;


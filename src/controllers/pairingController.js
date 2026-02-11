const db = require('../../config/database');

const getSavedPairings = async (req, res, next) => {
  try {
    const sessionId = req.query.session_id || req.headers['x-session-id'] || '';
    if (!sessionId) {
      return res.json({ success: true, data: [] });
    }
    const result = await db.query(
      'SELECT * FROM saved_pairings WHERE session_id = $1 ORDER BY created_at DESC',
      [sessionId]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

const createSavedPairing = async (req, res, next) => {
  try {
    const { session_id, primary_font, secondary_font } = req.body;
    if (!session_id || !primary_font || !secondary_font) {
      return res.status(400).json({
        success: false,
        message: 'session_id, primary_font, and secondary_font are required',
      });
    }
    const result = await db.query(
      `INSERT INTO saved_pairings (session_id, primary_font, secondary_font)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [session_id, primary_font, secondary_font]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSavedPairings,
  createSavedPairing,
};

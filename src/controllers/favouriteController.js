const db = require('../../config/database');

const getFavourites = async (req, res, next) => {
  try {
    const sessionId = req.query.session_id || req.headers['x-session-id'] || '';
    if (!sessionId) {
      return res.json({ success: true, data: [] });
    }
    const result = await db.query(
      'SELECT * FROM favourites WHERE session_id = $1 ORDER BY created_at DESC',
      [sessionId]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

const addFavourite = async (req, res, next) => {
  try {
    const { session_id, font_family, category } = req.body;
    if (!session_id || !font_family) {
      return res.status(400).json({
        success: false,
        message: 'session_id and font_family are required',
      });
    }
    const result = await db.query(
      `INSERT INTO favourites (session_id, font_family, category)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [session_id, font_family, category || null]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

const removeFavourite = async (req, res, next) => {
  try {
    const { id } = req.params;
    const sessionId = req.query.session_id || req.headers['x-session-id'];
    if (!sessionId) {
      return res.status(400).json({ success: false, message: 'session_id required' });
    }
    const result = await db.query(
      'DELETE FROM favourites WHERE id = $1 AND session_id = $2 RETURNING *',
      [id, sessionId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Favourite not found' });
    }
    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFavourites,
  addFavourite,
  removeFavourite,
};

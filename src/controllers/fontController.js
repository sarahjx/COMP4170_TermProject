const db = require('../../config/database');

const getAllFonts = async (req, res, next) => {
  try {
    const result = await db.query('SELECT * FROM fonts ORDER BY popularity DESC NULLS LAST');
    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

const getFontByFamily = async (req, res, next) => {
  try {
    const { family } = req.params;
    const result = await db.query('SELECT * FROM fonts WHERE family = $1', [family]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Font not found' });
    }
    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllFonts,
  getFontByFamily,
};

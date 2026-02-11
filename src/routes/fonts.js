const express = require('express');
const router = express.Router();
const fontController = require('../controllers/fontController');

router.get('/', fontController.getAllFonts);
router.get('/google', fontController.getFontsFromGoogle);
router.get('/:family', fontController.getFontByFamily);

module.exports = router;

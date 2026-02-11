const express = require('express');
const router = express.Router();
const fontsRoutes = require('./fonts');
const fontPairingsRoutes = require('./font-pairings');
const favouritesRoutes = require('./favourites');

router.use('/fonts', fontsRoutes);
router.use('/font-pairings', fontPairingsRoutes);
router.use('/favourites', favouritesRoutes);

module.exports = router;

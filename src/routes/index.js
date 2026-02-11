const express = require('express');
const router = express.Router();
const fontsRoutes = require('./fonts');
const fontPairingsRoutes = require('./font-pairings');
const favouritesRoutes = require('./favourites');

// API index route for quick discovery and health checks
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Font Generator API',
    endpoints: {
      fonts: {
        list: '/api/fonts',
        fromGoogle: '/api/fonts/google',
        byFamily: '/api/fonts/:family',
      },
      pairings: {
        list: '/api/font-pairings',
        create: '/api/font-pairings',
      },
      favourites: {
        list: '/api/favourites',
        create: '/api/favourites',
        delete: '/api/favourites/:id',
      },
    },
  });
});

router.use('/fonts', fontsRoutes);
router.use('/font-pairings', fontPairingsRoutes);
router.use('/favourites', favouritesRoutes);

module.exports = router;

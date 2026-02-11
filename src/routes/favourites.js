const express = require('express');
const router = express.Router();
const favouriteController = require('../controllers/favouriteController');

router.get('/', favouriteController.getFavourites);
router.post('/', favouriteController.addFavourite);
router.delete('/:id', favouriteController.removeFavourite);

module.exports = router;

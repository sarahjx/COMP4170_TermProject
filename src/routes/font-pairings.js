const express = require('express');
const router = express.Router();
const pairingController = require('../controllers/pairingController');

router.get('/', pairingController.getSavedPairings);
router.post('/', pairingController.createSavedPairing);

module.exports = router;

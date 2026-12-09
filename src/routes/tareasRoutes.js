const express = require('express');
const router = express.Router();
const tareasController = require('../controllers/tareasController');

router.get('/', (req, res) => tareasController.getTareas(req, res));
router.post('/', (req, res) => tareasController.postTarea(req, res));

module.exports = router;
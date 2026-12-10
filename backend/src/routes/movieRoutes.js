const router = require('express').Router();
const c = require('../controllers/movieController');
router.get('/', c.getAll);
router.get('/:id', c.getOne);
module.exports = router;

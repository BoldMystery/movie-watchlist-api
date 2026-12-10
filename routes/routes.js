const router = require('express').Router();
const controls = require('../controllers/Movie_controllers');

router.get('/',controls.getAllMovies);

router.post('/',controls.AddMovie);

router.delete('/:id',controls.DeleteMovie);

router.patch('/:id',controls.FlipWatched);

module.exports = router;


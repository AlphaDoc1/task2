const router = require('express').Router();
const auth = require('../middleware/auth');
const {
  getAll,
  getById,
  create,
  getMine,
  update,
  delete: deleteEvent
} = require('../controllers/eventController');

// Public
router.get('/', getAll);

// **IMPORTANT**: declare this *before* `/:id`
router.get('/mine', auth, getMine);

// Now the dynamic `:id` won’t catch `/mine`
router.get('/:id', getById);

// Protected (creator-only) routes
router.post('/', auth, create);
router.put('/:id', auth, update);
router.delete('/:id', auth, deleteEvent);

module.exports = router;

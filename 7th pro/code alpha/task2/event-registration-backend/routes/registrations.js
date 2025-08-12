const router = require('express').Router();
const auth = require('../middleware/auth');
const {
  registerForEvent,
  getUserRegs,
  cancel
} = require('../controllers/registrationController');

router.post('/', auth, registerForEvent);
router.get('/', auth, getUserRegs);
router.delete('/:id', auth, cancel);

module.exports = router;

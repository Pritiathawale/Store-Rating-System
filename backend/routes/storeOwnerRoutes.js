const router = require('express').Router();
const { verifyToken, allowRoles } = require('../middleware/auth');
const owner = require('../controllers/storeOwnerController');

router.use(verifyToken, allowRoles('store_owner'));

router.get('/dashboard', owner.dashboard);

module.exports = router;

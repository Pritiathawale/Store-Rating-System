const router = require('express').Router();
const { verifyToken, allowRoles } = require('../middleware/auth');
const userCtrl = require('../controllers/userController');
const { submitOrUpdateRating } = require('../controllers/ratingController');

router.use(verifyToken, allowRoles('normal'));

router.get('/stores', userCtrl.listStores);
router.post('/ratings', submitOrUpdateRating);

module.exports = router;

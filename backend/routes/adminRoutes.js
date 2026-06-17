const router = require('express').Router();
const { verifyToken, allowRoles } = require('../middleware/auth');
const admin = require('../controllers/adminController');

router.use(verifyToken, allowRoles('admin'));

router.get('/dashboard', admin.dashboard);
router.post('/users', admin.addUser);
router.post('/stores', admin.addStore);
router.get('/users', admin.listUsers);
router.get('/stores', admin.listStores);
router.get('/users/:id', admin.getUserDetails);

module.exports = router;

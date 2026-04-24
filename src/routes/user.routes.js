const router = require('express').Router()
const { getUsers } = require('../controllers/user.controller')
const auth = require('../middlewares/auth.middleware')

router.get('/', auth, getUsers)

module.exports = router

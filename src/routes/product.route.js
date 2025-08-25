const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller')


//GET ALL CATEGORY
router.get('/', productController.get)

//GET product BYID
router.get('/:id', productController.getById)

//CREATE product
router.post('/', productController.create)

//UPDATE product
router.patch('/:id', productController.update)

//DELETE product
router.delete('/:id', productController.remove)

module.exports = router
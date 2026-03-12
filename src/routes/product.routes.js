const express = require('express');
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProductsByName,
  filterProductsByCategory
} = require('../controllers/product.controller');

const router = express.Router();

router.get('/search', searchProductsByName);
router.get('/category', filterProductsByCategory);

router.route('/').post(createProduct).get(getAllProducts);

router
  .route('/:productId')
  .get(getProductById)
  .put(updateProduct)
  .delete(deleteProduct);

module.exports = router;


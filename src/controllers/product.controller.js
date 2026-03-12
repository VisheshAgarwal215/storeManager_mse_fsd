const Product = require('../models/Product');

function isMongoDuplicateKeyError(err) {
  return err && err.code === 11000;
}

function getDuplicateFields(err) {
  if (!err || !err.keyValue) return undefined;
  return Object.keys(err.keyValue);
}

async function createProduct(req, res) {
  try {
    const created = await Product.create(req.body);
    return res.status(201).json({
      message: 'Product created successfully',
      data: created
    });
  } catch (err) {
    if (isMongoDuplicateKeyError(err)) {
      return res.status(409).json({
        message: `Duplicate value for: ${(getDuplicateFields(err) || []).join(', ') || 'unique field'}`,
        error: err.message
      });
    }
    if (err && err.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation error',
        errors: Object.values(err.errors).map((e) => e.message)
      });
    }
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function getAllProducts(req, res) {
  try {
    const page = Number(req.query.page) > 0 ? Number(req.query.page) : 1;
    const limit = Number(req.query.limit) > 0 ? Number(req.query.limit) : 0;
    const skip = limit > 0 ? (page - 1) * limit : 0;

    const query = {};

    const [data, total] = await Promise.all([
      Product.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit || 0),
      Product.countDocuments(query)
    ]);

    return res.status(200).json({
      data,
      pagination: {
        total,
        page,
        limit: limit || total,
        pages: limit ? Math.ceil(total / limit) || 1 : 1
      }
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function getProductById(req, res) {
  try {
    const { productId } = req.params;
    const product = await Product.findOne({ productId });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json({ data: product });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function updateProduct(req, res) {
  try {
    const { productId } = req.params;
    const updated = await Product.findOneAndUpdate({ productId }, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json({
      message: 'Product updated successfully',
      data: updated
    });
  } catch (err) {
    if (isMongoDuplicateKeyError(err)) {
      return res.status(409).json({
        message: `Duplicate value for: ${(getDuplicateFields(err) || []).join(', ') || 'unique field'}`,
        error: err.message
      });
    }
    if (err && err.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation error',
        errors: Object.values(err.errors).map((e) => e.message)
      });
    }
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function deleteProduct(req, res) {
  try {
    const { productId } = req.params;
    const deleted = await Product.findOneAndDelete({ productId });

    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json({
      message: 'Product deleted successfully',
      data: deleted
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function searchProductsByName(req, res) {
  try {
    const { name } = req.query;
    if (!name) {
      return res.status(400).json({ message: 'Query parameter "name" is required' });
    }

    const regex = new RegExp(name, 'i');
    const products = await Product.find({ productName: regex }).sort({ createdAt: -1 });

    return res.status(200).json({ data: products });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function filterProductsByCategory(req, res) {
  try {
    const { category } = req.query;
    if (!category) {
      return res.status(400).json({ message: 'Query parameter "category" is required' });
    }

    const products = await Product.find({ category }).sort({ createdAt: -1 });

    return res.status(200).json({ data: products });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProductsByName,
  filterProductsByCategory
};


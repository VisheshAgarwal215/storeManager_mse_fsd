const mongoose = require('mongoose');

function generateProductId() {
  // Compact unique string without external deps
  return `prod_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

const productSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      unique: true,
      index: true,
      immutable: true,
      default: generateProductId
    },
    productName: {
      type: String,
      required: [true, 'productName is required'],
      trim: true
    },
    productCode: {
      type: String,
      required: [true, 'productCode is required'],
      unique: true,
      trim: true
    },
    category: {
      type: String,
      trim: true,
      default: ''
    },
    supplierName: {
      type: String,
      required: [true, 'supplierName is required'],
      trim: true
    },
    quantityInStock: {
      type: Number,
      default: 0,
      min: [0, 'quantityInStock must be >= 0']
    },
    reorderLevel: {
      type: Number,
      required: [true, 'reorderLevel is required'],
      validate: {
        validator: (v) => typeof v === 'number' && v > 0,
        message: 'reorderLevel must be > 0'
      }
    },
    unitPrice: {
      type: Number,
      required: [true, 'unitPrice is required'],
      validate: {
        validator: (v) => typeof v === 'number' && v > 0,
        message: 'unitPrice must be a positive number'
      }
    },
    manufactureDate: {
      type: Date
    },
    productType: {
      type: String,
      required: [true, 'productType is required'],
      enum: {
        values: ['Perishable', 'Non-Perishable'],
        message: 'productType must be Perishable or Non-Perishable'
      }
    },
    status: {
      type: String,
      default: 'Available',
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);


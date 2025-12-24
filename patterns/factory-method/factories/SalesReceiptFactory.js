const ReceiptFactory = require('../services/ReceiptFactory');
const SalesReceipt = require('../receipts/SalesReceipt');

class SalesReceiptFactory extends ReceiptFactory {
  createReceipt(items, paymentMethod) {
    return new SalesReceipt(items, paymentMethod);
  }
}

module.exports = SalesReceiptFactory;

const ReceiptFactory = require('../services/ReceiptFactory');
const RefundReceipt = require('../receipts/RefundReceipt');

class RefundReceiptFactory extends ReceiptFactory {
  createReceipt(items, originalReceiptNumber, reason) {
    return new RefundReceipt(items, originalReceiptNumber, reason);
  }
}

module.exports = RefundReceiptFactory;

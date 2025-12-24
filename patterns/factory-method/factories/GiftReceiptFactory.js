const ReceiptFactory = require('../services/ReceiptFactory');
const GiftReceipt = require('../receipts/GiftReceipt');

class GiftReceiptFactory extends ReceiptFactory {
  createReceipt(items, giftMessage) {
    return new GiftReceipt(items, giftMessage);
  }
}

module.exports = GiftReceiptFactory;

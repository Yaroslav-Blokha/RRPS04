const Receipt = require('../services/Receipt');

class RefundReceipt extends Receipt {
  constructor(items, originalReceiptNumber, reason) {
    super(items);
    this.originalReceiptNumber = originalReceiptNumber;
    this.reason = reason;
    this.refundAmount = this.calculateRefund();
  }

  calculateRefund() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  print() {
    console.log('\nЧЕК ПОВЕРНЕННЯ');
    console.log(`Номер чека: ${this.receiptNumber}`);
    console.log(`Оригінальний чек: ${this.originalReceiptNumber}`);
    console.log(`Дата: ${this.date.toLocaleString()}`);
    console.log(`Причина повернення: ${this.reason}`);
    console.log('\nТовари для повернення:');
    this.items.forEach(item => {
      console.log(`${item.name} - ${item.quantity} шт x ${item.price} грн = ${(item.price * item.quantity).toFixed(2)} грн`);
    });
    console.log(`\nСума повернення: ${this.refundAmount.toFixed(2)} грн`);
  }

  getData() {
    return {
      ...super.getData(),
      type: 'refund',
      originalReceiptNumber: this.originalReceiptNumber,
      reason: this.reason,
      refundAmount: this.refundAmount
    };
  }
}

module.exports = RefundReceipt;

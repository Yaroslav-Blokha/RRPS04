const Receipt = require('../services/Receipt');

class SalesReceipt extends Receipt {
  constructor(items, paymentMethod) {
    super(items);
    this.paymentMethod = paymentMethod;
    this.total = this.calculateTotal();
  }

  calculateTotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  print() {
    console.log('\nЧЕК ПРОДАЖУ');
    console.log(`Номер чека: ${this.receiptNumber}`);
    console.log(`Дата: ${this.date.toLocaleString()}`);
    console.log('\nТовари:');
    this.items.forEach(item => {
      console.log(`${item.name} - ${item.quantity} шт x ${item.price} грн = ${(item.price * item.quantity).toFixed(2)} грн`);
    });
    console.log(`\nЗагальна сума: ${this.total.toFixed(2)} грн`);
    console.log(`Спосіб оплати: ${this.paymentMethod}`);
  }

  getData() {
    return {
      ...super.getData(),
      type: 'sales',
      paymentMethod: this.paymentMethod,
      total: this.total
    };
  }
}

module.exports = SalesReceipt;

const Receipt = require('../services/Receipt');

class GiftReceipt extends Receipt {
  constructor(items, giftMessage) {
    super(items);
    this.giftMessage = giftMessage || 'Вітаємо з подарунком!';
  }

  print() {
    console.log('\nПОДАРУНКОВИЙ ЧЕК');
    console.log(`Номер: ${this.receiptNumber}`);
    console.log(`Дата: ${this.date.toLocaleString()}`);
    console.log(`\n${this.giftMessage}\n`);
    console.log('Товари:');
    this.items.forEach(item => {
      console.log(`- ${item.name} (${item.quantity} шт)`);
    });
    console.log('\nДякуємо за покупку!');
  }

  getData() {
    return {
      ...super.getData(),
      type: 'gift',
      giftMessage: this.giftMessage
    };
  }
}

module.exports = GiftReceipt;

class Receipt {
  constructor(items) {
    this.receiptNumber = this.generateReceiptNumber();
    this.date = new Date();
    this.items = items || [];
  }

  generateReceiptNumber() {
    return `R${Date.now()}`;
  }

  print() {
    return '';
  }

  getData() {
    return {
      receiptNumber: this.receiptNumber,
      date: this.date,
      items: this.items
    };
  }
}

module.exports = Receipt;

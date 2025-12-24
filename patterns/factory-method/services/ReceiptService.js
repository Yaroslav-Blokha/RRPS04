class ReceiptService {
  constructor(factory) {
    this.factory = factory;
  }

  setFactory(factory) {
    this.factory = factory;
  }

  processReceipt(...args) {
    const receipt = this.factory.createReceipt(...args);
    receipt.print();
    return receipt;
  }
}

module.exports = ReceiptService;

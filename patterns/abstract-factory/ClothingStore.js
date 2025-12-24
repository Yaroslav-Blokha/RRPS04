class ClothingStore {
  constructor(factory) {
    this.factory = factory;
    this.headwear = null;
    this.outerwear = null;
    this.footwear = null;
  }

  createOutfit() {
    this.headwear = this.factory.createHeadwear();
    this.outerwear = this.factory.createOuterwear();
    this.footwear = this.factory.createFootwear();
  }

  showOutfit() {
    console.log('\nКомплект одягу:');
    console.log('- Головний убір: ' + this.headwear.wear() + ' (розмір: ' + this.headwear.getSize() + ')');
    console.log('- Верхній одяг: ' + this.outerwear.wear() + ' (температура: ' + this.outerwear.getTemperature() + '°C)');
    console.log('- Взуття: ' + this.footwear.wear() + ' (розмір: ' + this.footwear.getSize() + ')');
  }
}

module.exports = ClothingStore;

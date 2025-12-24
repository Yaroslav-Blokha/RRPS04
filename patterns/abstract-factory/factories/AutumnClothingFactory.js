const ClothingFactory = require('../interfaces/ClothingFactory');
const AutumnCap = require('../autumn/AutumnCap');
const AutumnCoat = require('../autumn/AutumnCoat');
const AutumnShoes = require('../autumn/AutumnShoes');

class AutumnClothingFactory extends ClothingFactory {
  createHeadwear() {
    return new AutumnCap();
  }

  createOuterwear() {
    return new AutumnCoat();
  }

  createFootwear() {
    return new AutumnShoes();
  }
}

module.exports = AutumnClothingFactory;

const ClothingFactory = require('../interfaces/ClothingFactory');
const SummerHat = require('../summer/SummerHat');
const SummerShirt = require('../summer/SummerShirt');
const SummerSandals = require('../summer/SummerSandals');

class SummerClothingFactory extends ClothingFactory {
  createHeadwear() {
    return new SummerHat();
  }

  createOuterwear() {
    return new SummerShirt();
  }

  createFootwear() {
    return new SummerSandals();
  }
}

module.exports = SummerClothingFactory;

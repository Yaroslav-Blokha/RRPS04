const ClothingFactory = require('../interfaces/ClothingFactory');
const WinterHat = require('../winter/WinterHat');
const WinterJacket = require('../winter/WinterJacket');
const WinterBoots = require('../winter/WinterBoots');

class WinterClothingFactory extends ClothingFactory {
  createHeadwear() {
    return new WinterHat();
  }

  createOuterwear() {
    return new WinterJacket();
  }

  createFootwear() {
    return new WinterBoots();
  }
}

module.exports = WinterClothingFactory;

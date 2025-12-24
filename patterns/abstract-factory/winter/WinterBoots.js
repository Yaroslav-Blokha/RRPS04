const Footwear = require('../interfaces/Footwear');

class WinterBoots extends Footwear {
  wear() {
    return 'Взуваю теплі зимові чоботи';
  }

  getSize() {
    return 42;
  }
}

module.exports = WinterBoots;

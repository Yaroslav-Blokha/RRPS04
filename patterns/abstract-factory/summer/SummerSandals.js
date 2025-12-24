const Footwear = require('../interfaces/Footwear');

class SummerSandals extends Footwear {
  wear() {
    return 'Взуваю легкі літні сандалі';
  }

  getSize() {
    return 41;
  }
}

module.exports = SummerSandals;

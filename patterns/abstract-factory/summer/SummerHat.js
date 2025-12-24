const Headwear = require('../interfaces/Headwear');

class SummerHat extends Headwear {
  wear() {
    return 'Надягаю легкий літній капелюх від сонця';
  }

  getSize() {
    return 56;
  }
}

module.exports = SummerHat;

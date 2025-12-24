const Outerwear = require('../interfaces/Outerwear');

class SummerShirt extends Outerwear {
  wear() {
    return 'Надягаю легку літню сорочку';
  }

  getTemperature() {
    return 30;
  }
}

module.exports = SummerShirt;

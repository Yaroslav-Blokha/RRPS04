const Headwear = require('../interfaces/Headwear');

class WinterHat extends Headwear {
  wear() {
    return 'Надягаю теплу зимову шапку з хутром';
  }

  getSize() {
    return 58;
  }
}

module.exports = WinterHat;

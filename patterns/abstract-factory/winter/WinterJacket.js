const Outerwear = require('../interfaces/Outerwear');

class WinterJacket extends Outerwear {
  wear() {
    return 'Надягаю теплу зимову куртку з підкладкою';
  }

  getTemperature() {
    return -20;
  }
}

module.exports = WinterJacket;

const Outerwear = require('../interfaces/Outerwear');

class AutumnCoat extends Outerwear {
  wear() {
    return 'Надягаю осіннє пальто';
  }

  getTemperature() {
    return 10;
  }
}

module.exports = AutumnCoat;

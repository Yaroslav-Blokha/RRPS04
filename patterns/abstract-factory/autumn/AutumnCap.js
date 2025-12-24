const Headwear = require('../interfaces/Headwear');

class AutumnCap extends Headwear {
  wear() {
    return 'Надягаю осінню кепку';
  }

  getSize() {
    return 57;
  }
}

module.exports = AutumnCap;

const Footwear = require('../interfaces/Footwear');

class AutumnShoes extends Footwear {
  wear() {
    return 'Взуваю осінні черевики';
  }

  getSize() {
    return 42;
  }
}

module.exports = AutumnShoes;

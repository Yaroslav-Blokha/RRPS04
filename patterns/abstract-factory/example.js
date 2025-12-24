const ClothingStore = require('./ClothingStore');
const WinterClothingFactory = require('./factories/WinterClothingFactory');
const SummerClothingFactory = require('./factories/SummerClothingFactory');
const AutumnClothingFactory = require('./factories/AutumnClothingFactory');

function testAbstractFactory() {
  console.log('1. Зимовий одяг:');
  const winterStore = new ClothingStore(new WinterClothingFactory());
  winterStore.createOutfit();
  winterStore.showOutfit();

  console.log('\n2. Літній одяг:');
  const summerStore = new ClothingStore(new SummerClothingFactory());
  summerStore.createOutfit();
  summerStore.showOutfit();

  console.log('\n3. Осінній одяг:');
  const autumnStore = new ClothingStore(new AutumnClothingFactory());
  autumnStore.createOutfit();
  autumnStore.showOutfit();
}

testAbstractFactory();

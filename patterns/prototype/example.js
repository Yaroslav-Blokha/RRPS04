const DocumentManager = require('./DocumentManager');
const TextDocument = require('./documents/TextDocument');
const SpreadsheetDocument = require('./documents/SpreadsheetDocument');
const PresentationDocument = require('./documents/PresentationDocument');

function testPrototypePattern() {
  const manager = new DocumentManager();

  const textPrototype = new TextDocument(
    'Шаблон звіту',
    'Це базовий шаблон для звітів компанії. Використовуйте його для створення нових звітів.',
    'Адміністратор'
  );
  textPrototype.setFontSize(14);
  textPrototype.setFontFamily('Times New Roman');
  textPrototype.addMetadata('department', 'IT');

  const spreadsheetPrototype = new SpreadsheetDocument(
    'Шаблон бюджету',
    'Фінансовий звіт',
    'Бухгалтерія'
  );
  spreadsheetPrototype.setDimensions(200, 50);
  spreadsheetPrototype.addFormula('=SUM(A1:A10)');
  spreadsheetPrototype.addFormula('=AVERAGE(B1:B10)');

  const presentationPrototype = new PresentationDocument(
    'Шаблон презентації',
    'Корпоративна презентація',
    'Маркетинг'
  );
  presentationPrototype.addSlide('Титульний слайд');
  presentationPrototype.addSlide('Зміст');
  presentationPrototype.addSlide('Висновки');
  presentationPrototype.setTheme('Професійна');

  manager.registerPrototype('text', textPrototype);
  manager.registerPrototype('spreadsheet', spreadsheetPrototype);
  manager.registerPrototype('presentation', presentationPrototype);

  console.log('Зареєстровані прототипи:', manager.getPrototypeNames().join(', '));
  console.log('\n');

  console.log('1. Клонування текстового документа:');
  const doc1 = manager.cloneDocument('text');
  doc1.setTitle('Квартальний звіт Q1');
  doc1.setAuthor('Іван Петренко');
  console.log(doc1.getInfo());

  console.log('2. Клонування таблиці:');
  const doc2 = manager.cloneDocument('spreadsheet');
  doc2.setTitle('Бюджет 2024');
  doc2.setAuthor('Марія Коваленко');
  doc2.addFormula('=SUM(C1:C100)');
  console.log(doc2.getInfo());

  console.log('3. Клонування презентації:');
  const doc3 = manager.cloneDocument('presentation');
  doc3.setTitle('Презентація продукту');
  doc3.setAuthor('Олег Сидоренко');
  doc3.addSlide('Демонстрація');
  doc3.setTransition('Slide');
  console.log(doc3.getInfo());

  console.log('4. Оригінал не змінюється:');
  console.log(textPrototype.getInfo());
}

testPrototypePattern();

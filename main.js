// --- Task 7: Фильтрация имен (длина <= 5) ---
function filterShortNames(names) {
  return names.filter(name => name.trim().length <= 5);
}

// --- Task 8: Куб чисел с заменой кратных 3 и 5 на 0 ---
function processNumbers(numbers) {
  return numbers.map(num => {
    // Проверка кратности 15 (3 * 5)
    if (num % 15 === 0) {
      return 0;
    }
    // Возведение в куб
    return num ** 3;
  });
}

// --- Task 9: Длина слов ---
function getWordLengths(words) {
  return words.map(word => word.length);
}

// --- Task 10: Форматирование в HTML-строки ---
function wrapNumbersInDiv(numbers) {
  return numbers.map(num => `<div>${num}</div>`);
}

// --- Task 11: Фильтрация строк по четной длине ---
function filterEvenLengthStrings(strings) {
  return strings.filter(str => str.length % 2 === 0);
}

// ==========================================================
//                   ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ
// ==========================================================

console.log('--- Task 7 ---');
const input7 = ['Евдоким', 'Ivan', 'Игнат', 'Denis '];
console.log(`Input: ${input7}`);
console.log(`Output: ${filterShortNames(input7)}`);
// Ожидаемый вывод: ['Ivan', 'Игнат', 'Denis ']

console.log('\n--- Task 8 ---');
const input8 = [7, 8, 15, 30, 2];
console.log(`Input: ${input8}`);
console.log(`Output: ${processNumbers(input8)}`);
// Ожидаемый вывод: [ 343, 512, 0, 0, 8 ]

console.log('\n--- Task 9 ---');
const input9 = ['Термос', 'Ураган', 'Земля', 'Комбо', 'Корень'];
console.log(`Input: ${input9}`);
console.log(`Output: ${getWordLengths(input9)}`);
// Ожидаемый вывод: [6, 6, 5, 5, 6]

console.log('\n--- Task 10 ---');
const input10 = [1, 2, 3, 4, 5];
console.log(`Input: ${input10}`);
console.log(`Output: ${wrapNumbersInDiv(input10)}`);
// Ожидаемый вывод: [ '<div>1</div>', '<div>2</div>', '<div>3</div>', '<div>4</div>', '<div>5</div>' ]

console.log('\n--- Task 11 ---');
const input11 = ['ab', 'abc', 'abcd'];
console.log(`Input: ${input11}`);
console.log(`Output: ${filterEvenLengthStrings(input11)}`);
// Ожидаемый вывод: ['ab', 'abcd']
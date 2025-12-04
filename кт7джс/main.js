// // Задание1
// let word = 'Арнольд';
// let result1 = '';
// for (let i = 0; i < word.length; i++) {
//   let char = word[i].toLowerCase();
//   if (char !== 'а' && char !== 'о') {
//     result1 += word[i];
//   }
// }
// console.log( result1);
//
// // Задание2
//
// let num = 20;
// for (let i = 1; i <= num; i++) {
//   if (i % 3 === 0) {
//     console.log(i);
//   }
// }

// // Задание3
// let num = 5;
// let result = '';
// for (let i = 1; i <= num; i++) {
//   result += i;
//   console.log(result);
// }

// // Задание 4
//
// let num = 4;
// let sum = 0;
// for (let i = 1; i <= num; i++) {
//   let factorial = 1;
//   for (let j = 1; j <= i; j++) {
//     factorial *= j;
//   }
//   sum += factorial;
// }
// console.log(sum);
//
// let word = 'потоп';
// let reversed = word.split('').reverse().join('');
// console.log(word === reversed ? 'YES' : 'NO');

// 'потоп'.split('')
// Результат: ['п', 'о', 'т', 'о', 'п']
// ['п', 'о', 'т', 'о', 'п'].reverse()
// Результат: ['п', 'о', 'т', 'о', 'п']
// (осталось так же, потому что палиндром)
// ['п', 'о', 'т', 'о', 'п'].join('')
// // Результат: 'потоп'
// '' в скобках означает "склеивай без разделителей".
//     Если бы было join('-'), получилось бы 'п-о-т-о-п'.
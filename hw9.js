
// // Напиши функцію logItems(array), яка отримує масив і використовує цикл for, який для кожного елемента масиву буде виводити в консоль повідомлення в форматі [номер елемента] - [значення елемента].
// // Нумерація повинна починатися з 1. Наприклад, для першого елемента масиву ['Mango', 'Poly', 'Ajax'] з індексом 0 буде виведено '1 - Mango', а для індексу 2 виведе '3 - Ajax'.

function logItems(array) {
    for (let i = 0; i < array.length; i += 1){
        console.log(`${i + 1} ${array[i]}`);
    }
}
logItems(["Mango", "Poly", "Ajax"]);

    
//Напиши скрипт підрахунку вартості гравіювання прикрас. Для цього створи функцію calculateEngravingPrice(message, pricePerWord) приймаючу рядок (в рядку будуть тільки слова і прогалини) і ціну гравіювання одного слова, і повертає ціну гравіювання всіх слів в рядку.
function calculateEngravingPrice(message, pricePerWord) {
    const message2 = message.split(' ')
    let sum = 0
    for (let i = 0; i < message2.length; i++) {
        sum += pricePerWord
        
    }
    return sum;
}

console.log(
  calculateEngravingPrice(
    "Lorem ipsum dolor sit amet consectetur adipisicing elit ррпрпооо",
    10
  )
);







//Напиши функцію findLongestWord(string), яка приймає параметром довільний рядок (в рядку будуть тільки слова і прогалини) і повертає найдовше слово в цьому рядку.
function findLongestWord(string) {
  const words = string.split(" ");
  let longestWord = "";
  for (let i = 0; i < words.length; i++) {
      if (words[i].length > longestWord.length) {
        longestWord = words[i];
      }
  }
  return longestWord;
}

console.log(
  findLongestWord(
    "Lorem ipsum dolor sit amet consectetur adipisicing elit ррпрпооо"
  )
);




//Напиши функцію formatString(string) яка приймає рядок і форматує його якщо необхідно.



// Якщо довжина рядка не перевищує 40 символів, функція повертає її в початковому вигляді.
// Якщо довжина більше 40 символів, то функція обрізає рядок до 40-ка символів і додає в кінець рядка три крапки '...', після чого повертає укорочену версію.


function formatString(string) {
  const lowerText = string.toLowerCase();
  console.log(lowerText);
  if (lowerText.length < 41) {
    return lowerText;
  } else {
    return lowerText.slice(0, 41) + "...";
  }
}
const qwerty = "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww";
console.log(formatString(qwerty));

















//Напиши функцію checkForSpam(message), приймаючу 1 параметр message — рядок. Функція перевіряє її на вміст слів spam і sale. Якщо знайшли заборонене слово, то функція повертає true, якщо заборонених слів немає функція повертає false. Слова в рядку можуть бути в довільному регістрі.

function checkForSpam(message) {
  const lowerMessage = message.toLowerCase();
  return lowerMessage.includes("spam") || lowerMessage.includes("sale");
}

console.log(checkForSpam(prompt("Введіть текст")));







//Напиши скрипт з наступним функціоналом:



// При завантаженні сторінки користувачеві пропонується в prompt ввести число. Введення зберігається в змінну input і додається в масив чисел numbers.
// Операція введення числа користувачем і збереження в масив триває до тих пор, пір, поки користувач не натисне Cancel в prompt.
// Після того як користувач припинив введення натиснувши Cancel, якщо масив не порожній, необхідно порахувати суму всіх елементів масиву і записати її в змінну total. Використовуй цикл for або for...of. Після чого в консоль виведи рядок 'Загальна сума чисел дорівнює [сума]'.
const numbers = [];
let total = 0;
let input = prompt("Введіть число");

while (input !== null) {
  const num = Number(input); 

  if (Number.isNaN(num)) {
    alert("Це не число! Спробуйте ще раз.");
  } else {
    numbers.push(num);
  }

  input = prompt("Введіть число");
}

for (let i = 0; i < numbers.length; i++) {
  total += numbers[i];
}

if (numbers.length > 0) {
  alert(`Загальна сума чисел дорівнює ${total}`);
} else {
  alert("Ви не ввели жодного числа.");
}
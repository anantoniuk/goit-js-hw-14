// Завдання
const players = [
  { id: "player-1", name: "Mango", timePlayed: 310, points: 54, online: false },
  { id: "player-2", name: "Poly", timePlayed: 470, points: 92, online: true },
  { id: "player-3", name: "Kiwi", timePlayed: 230, points: 48, online: true },
  { id: "player-4", name: "Ajax", timePlayed: 150, points: 71, online: false },
  { id: "player-5", name: "Chelsy", timePlayed: 80, points: 48, online: true },
];

// Використовуючи 👆 масив об’єктів виконай наступні завдання
// 1. Отримати масив імен всіх гравців
const playersNames = players.map((player) => player.name);
console.log(playersNames);
// 2. Отримати масив всіх гравців офлайн

const playersOffline = players.filter((player) => !player.online);
console.log(playersOffline);
// 3. Отримати масив всіх хардкорних гравців з часом більше 250
const playersHardcoreTime = players.filter((player) => player.timePlayed > 250);
console.log(playersHardcoreTime);
// 4. Знайти гравця по id (Напишіть функцію, яка повертатиме потрібний результат)
const findPlayerById = (players, id) => {
  return players.find((player) => player.id === id);
};
console.log(findPlayerById(players, "player-3"));
// 5. Перевірити чи всі гравці онлайн
const isOnlineAll = players.every((player) => player.online);
console.log(isOnlineAll);

// Творчі завдання~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// 1. Напишіть функцію, яка отримує масив чисел (створити самостійно) і  повертає новий масив, що містить лише парні числа.
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const getEvenNumber = (numbers) => {
  return numbers.filter((num) => num % 2 === 0);
};
console.log(getEvenNumber(numbers));
// 2. Напишіть функцію, яка отримує масив об'єктів і повертає масив імен з тих об'єктів, які мають вік більше 18 років.
const people = [
  { name: "John", age: 32, occupation: "programmer" },
  { name: "Jane", age: 26, occupation: "teacher" },
  { name: "Mike", age: 42, occupation: "engineer" },
  { name: "Emily", age: 17, occupation: "designer" },
];
const getAdults = (users) => {
  const filteredUsers = users.filter((user) => user.age > 18);
  const names = filteredUsers.map((user) => user.name);
  return names;
};
console.log(getAdults(people));
// 3. Напишіть функцію filterRange(arr, a, b), яка приймає масив arr, шукає в ньому елементи більші-рівні a та менші-рівні b і віддає масив цих елементів.
const array = [1, 27, 3, 44, 4, 5, 16, 6, 7];
const filterRange = (arr, a, b) => {
  return arr.filter((num) => num >= a && num <= b);
};
console.log(filterRange(array, 7, 30));

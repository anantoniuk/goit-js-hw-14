import { users } from "./users.js";
// Завдання 4
// Отримати масив тільки неактивних користувачів (поле isActive).

const getInactiveUsers = (users) => {
  return users.filter((user) => !user.isActive);
};

console.log(getInactiveUsers(users)); // [об'єкт Moore Hensley, об'єкт Ross Vazquez, об'єкт Blackburn Dotson]

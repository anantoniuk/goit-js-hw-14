import { users } from "./users.js";
// Завдання 3
// Отримати масив імен користувачів за статтю (поле gender)

const getUsersWithGender = (users, gender) => {
  return users.filter((user) => user.gender === gender);
};

console.log(getUsersWithGender(users, "male")); // [ 'Moore Hensley', 'Ross Vazquez', 'Carey Barr', 'Blackburn Dotson' ]

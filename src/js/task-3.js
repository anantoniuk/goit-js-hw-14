import { users } from "./users.js";
// Завдання 3
// Отримати масив імен користувачів за статтю (поле gender)

const getUsersWithGender = (users, gender) => {
  const filteredUsers = users.filter((user) => user.gender === gender);
  const names = filteredUsers.map((user) => user.name);
  return names;
};

console.log(getUsersWithGender(users, "male")); // [ 'Moore Hensley', 'Ross Vazquez', 'Carey Barr', 'Blackburn Dotson' ]

const players = [
  { id: "player-1", name: "Mango", timePlayed: 310, points: 54, online: false },
  { id: "player-2", name: "Poly", timePlayed: 470, points: 92, online: true },
  { id: "player-3", name: "Kiwi", timePlayed: 230, points: 48, online: true },
  { id: "player-4", name: "Ajax", timePlayed: 150, points: 71, online: false },
  { id: "player-5", name: "Chelsy", timePlayed: 80, points: 48, online: true },
];
// Отримати масив імен всіх гравців
const playersNames = players.map((player) => player.name);
console.log(playersNames);

// Збільшити кількість годин гравця по id. Переписати на тернарник  (Напишіть функцію, яка повертатиме потрібний результат)
const increasePlayerHour = (arr, id, hours) => {
  const result = arr.map((player) => {
    if (id === player.id) {
      return {
        ...player,
        timePlayed: player.timePlayed + hours,
      };
    }
    return player;
  });
  return result;
};
console.log(increasePlayerHour(players, "player-3", 60));

//Отримати масив всіх гравців онлайн
const onlinePlayers = players.filter((player) => player.online);
console.log(onlinePlayers);

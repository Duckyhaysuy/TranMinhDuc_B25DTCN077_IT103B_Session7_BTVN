let team = [
  "P01-Nguyễn Văn A-Thủ môn",
  "P02-Trần Văn B-Hậu vệ",
  "P03-Lê Văn C-Hậu vệ",
  "P04-Phạm Văn D-Tiền vệ",
  "P05-Hoàng Văn E-Tiền đạo"
];

function getAllPositions() {
  let positions = [];

  for (let i = 0; i < team.length; i++) {
    let parts = team[i].split("-");
    let position = parts[2];

    if (!positions.includes(position)) {
      positions.push(position);
    }
  }
  return positions;
}

function findPlayersWithLongestName() {
  let longestName = "";

  for (let i = 0; i < team.length; i++) {
    let name = team[i].split("-")[1];

    if (name.length > longestName.length) {
      longestName = name;
    }
  }

  return longestName;
}

function countPlayersStartingWithLetter(letter) {
  let count = 0;
  letter = letter.toLowerCase();

  for (let i = 0; i < team.length; i++) {
    let name = team[i].split("-")[1].toLowerCase();
    if (name.startsWith(letter)) {
      count++;
    }
  }
  return count;
}

console.log("Các vị trí trong đội:", getAllPositions());
console.log("Cầu thủ có tên dài nhất:", findPlayersWithLongestName());
console.log("Số cầu thủ tên bắt đầu bằng 'n':", countPlayersStartingWithLetter("n"));

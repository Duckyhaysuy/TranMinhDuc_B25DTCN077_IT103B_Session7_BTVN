// ===== DỮ LIỆU MẪU =====
let team = [
  "P01-Nguyễn Văn A-Thủ môn",
  "P02-Trần Văn B-Hậu vệ",
  "P03-Lê Văn C-Hậu vệ",
  "P04-Phạm Văn D-Tiền vệ",
  "P05-Hoàng Văn E-Tiền đạo"
];

function getShortestPlayerName() {
  let shortestName = team[0].split("-")[1];
  for (let i = 1; i < team.length; i++) {
    let name = team[i].split("-")[1];

    if (name.length < shortestName.length) {
      shortestName = name;
    }
  }
  return shortestName;
}

function countPlayersWithPositionLengthGreaterThan(length) {
  let count = 0;
  for (let i = 0; i < team.length; i++) {
    let position = team[i].split("-")[2];
    if (position.length > length) {
      count++;
    }
  }

  return count;
}

console.log("Cầu thủ có tên ngắn nhất:", getShortestPlayerName());
console.log("Số cầu thủ có vị trí dài hơn 7 ký tự:", countPlayersWithPositionLengthGreaterThan(7));

let playerIds = [];
let playerPositions = [];
let positionNames = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];
let n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

for (let i = 0; i < n; i++) {
    alert("Nhập cầu thủ " + (i + 1));
    let id;
    do {
        id = prompt("Mã cầu thủ:");
    } while (playerIds.includes(id));

    let pos;
    do {
        pos = parseInt(prompt("Vị trí (1: Thủ môn  2: Hậu vệ  3: Tiền vệ  4: Tiền đạo)"));
    } while (pos < 1 || pos > 4);

    playerIds.push(id);
    playerPositions.push(pos);
}

function printTeamRoster() {
    console.log("Đội bóng hiện tại (" + playerIds.length + " cầu thủ):");
    for (let i = 0; i < playerIds.length; i++) {
        console.log(
            (i + 1) + ". " + playerIds[i] + " - " + positionNames[playerPositions[i] - 1]
        );
    }
}

function findPlayersByPosition(position) {
    let result = [];
    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            result.push(i);
        }
    }
    return result;
}

let findPos = parseInt(prompt("Nhập vị trí cầu thủ muốn đếm (1: Thủ môn  2: Hậu vệ  3: Tiền vệ  4: Tiền đạo)"));

printTeamRoster();
let indexes = findPlayersByPosition(findPos);
console.log("Số cầu thủ ở vị trí " + positionNames[findPos - 1] + ": " + indexes.length);
console.log("Các chỉ số cầu thủ ở vị trí " + positionNames[findPos - 1] + ": " + indexes.join(", "));

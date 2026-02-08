let playerIds = [];
let playerPositions = [];
let n = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

for (let i = 0; i < n; i++) {
    alert("Nhập cầu thủ " + (i + 1));
    let id;
    do {
        id = prompt("Mã cầu thủ:");
    } while (playerIds.includes(id));

    let pos;
    do {
        pos = Number(prompt("Vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo)"));
    } while (pos < 1 || pos > 4);
    playerIds.push(id);
    playerPositions.push(pos);
}

function printTeamRoster() {
    console.log("Danh sách đội bóng:");
    for (let i = 0; i < playerIds.length; i++) {
        let positionName = "";
        if (playerPositions[i] === 1) positionName = "Thủ môn";
        if (playerPositions[i] === 2) positionName = "Hậu vệ";
        if (playerPositions[i] === 3) positionName = "Tiền vệ";
        if (playerPositions[i] === 4) positionName = "Tiền đạo";
        console.log((i + 1) + ". " + playerIds[i] + " - " + positionName);
    }
}

let findPos = Number(prompt("Nhập vị trí muốn tìm (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo)"));
printTeamRoster();
let indexes = findPlayersByPosition(findPos);
console.log("Số cầu thủ ở vị trí đã chọn: " + indexes.length);
console.log("Các chỉ số (index): " + indexes);



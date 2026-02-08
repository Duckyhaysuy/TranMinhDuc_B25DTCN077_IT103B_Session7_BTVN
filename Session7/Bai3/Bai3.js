let players = [];
let n = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));
for (let i = 0; i < n; i++) {
    let id;
    do {
        id = prompt("Nhập mã cầu thủ:");
    } while (players.some(p => p.split("-")[0] === id));

    let name;
    do {
        name = prompt("Nhập tên cầu thủ:");
    } while (name === "");

    let posNum;
    do {
        posNum = Number(prompt("Vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo)"));
    } while (posNum < 1 || posNum > 4);

    let position = "";
    if (posNum === 1) position = "Thủ môn";
    if (posNum === 2) position = "Hậu vệ";
    if (posNum === 3) position = "Tiền vệ";
    if (posNum === 4) position = "Tiền đạo";

    players.push(id + "-" + name + "-" + position);
}

function printTeamRoster() {
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        console.log((i + 1) + ". Mã: " + parts[0] + ", Tên: " + parts[1] + ", Vị trí: " + parts[2]);
    }
}

function pushPlayer(name, position) {
    let id = "P" + (players.length + 1).toString().padStart(3, "0");
    players.push(id + "-" + name + "-" + position);
}
printTeamRoster();

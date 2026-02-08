let players = [];
let goals = [];

function addPlayer(name, goal){
  players.push(name);
  goals.push(goal);
  alert("Đã thêm " + name + " thành công.");
}

function showSquad(){
  if(players.length == 0){ alert("Chưa có cầu thủ"); return; }
  let s = "";
  for(let i=0;i<players.length;i++)
    s += (i+1) + ". " + players[i] + " - " + goals[i] + " bàn\n";
  alert(s);
}

const getTotalGoals = function(){
  let sum = 0;
  for(let i=0;i<goals.length;i++) sum += goals[i];
  return sum;
}

function findMostGoals(arr){
  let max = arr[0];
  for(let i=1;i<arr.length;i++) if(arr[i] > max) max = arr[i];
  return max;
}

let choice;
do{
  choice = prompt(
    "--- QUẢN LÝ ĐỘI BÓNG ---\n" +
    "1. Nhập cầu thủ\n" +
    "2. Xem danh sách\n" +
    "3. Tổng bàn thắng\n" +
    "4. Vua phá lưới\n" +
    "0. Thoát"
  );

  switch(choice){
    case "1":
      let name = prompt("Nhập tên cầu thủ:");
      let goal = +prompt("Nhập số bàn thắng:");
      addPlayer(name, goal);
      break;

    case "2":
      showSquad();
      break;

    case "3":
      alert("Tổng số bàn thắng: " + getTotalGoals() + " bàn");
      break;

    case "4":
      if(goals.length == 0){ alert("Chưa có dữ liệu"); break; }
      let max = findMostGoals(goals);
      let idx = goals.indexOf(max);
      alert("Vua phá lưới: " + players[idx] + " - " + max + " bàn");
      break;

    case "0":
      alert("Thoát chương trình");
      break;

    default:
      alert("Chọn sai, nhập lại!");
  }
}while(choice != "0");


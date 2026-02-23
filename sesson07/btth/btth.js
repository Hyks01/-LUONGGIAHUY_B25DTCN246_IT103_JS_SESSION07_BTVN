/*
    Tạo 2 mảng
    1. Chứa tên cầu thủ
    2. Chứa số bàn thắng tương ứng

*/
let playerList = [];
let goalList = [];
let choose;
do {
    choose = prompt(
        `
            1. Nhập cầu thủ mới
            2. Xem danh sách đội hình
            3. Xem thành tích toàn đội
            4. Tìm vua phá lưới
            0. Thoát

        `,
    );

    switch (choose) {
        case 0:
            console.log("thoát chương trình");
            break;
        case 1:
            let name = prompt("mời nhập tên cầu thủ");
            let goal = +prompt("nhập số bàn thắng");
            addPlayer(name, goal);
            break;
        case 2:
            //   console.log("xem danh sách đội hình");
            showSquad();
            break;
        case 3:
            console.log(` tổng số bàn thắng của cả đội là: `,getTotalGoals());

            break;
        case 4:
            for (let i = 0; i < goalList.length; i++) {
                if(goalList[i]==findMostGoals(goalList)){
                    console.log(` cầu thủ ${playerList [i]} ghi nhiều bàn nhất: ${goalList[i]} bàn!`)

                }

            }
            break;
        default:
            console.log("lựa chọn không hợp lệ!");
            break;
    }
} while (choose != 0);

// 1. hàm thêm cầu thủ
function addPlayer(name, goal) {
    playerList.push(name);
    goalList.push(goal);
    console.log(` thêm cầu thủ ${name} thành công!`);
}

//2. hiển thị danh sách cầu thủ
function showSquad() {
    for (let i = 0; i < playerList.length; i++) {
        console.log(` ${i + 1}  ${playerList[i]}   - ${goalList[i]} bàn `);
    }
}

// 3. xem thành tích toàn đội
function getTotalGoals() {
    let sum = 0;
    for (let i = 0; i < goalList.length; i++) {
        sum += goalList[i];
    }
    return sum;
}

// 4. tìm vua phá lưới  [5,4,3,2,1]
function findMostGoals(goalsArray) {
    let max =goalsArray[0];
    for (let i = 0; i < goalsArray.length; i++) {
        if(goalsArray[i]>max){
            max= goalsArray[i];
        }
    }
    return max
}

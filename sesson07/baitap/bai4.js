var players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];

function printTeamRoster() {
    var chuoi = "Danh sách đội bóng (" + players.length + " cầu thủ):\n";
    for (var i = 0; i < players.length; i++) {
        var parts = players[i].split("-");
        var ma = parts[0];
        var ten = parts[1];
        var viTri = parts[2];
        chuoi += "  " + (i + 1) + ". " + ma + " | " + ten + " | " + viTri + "\n";
    }
    return chuoi;
}

function countPlayerByPosition(arr) {
    var dsViTri = [];
    var dsSoLuong = [];

    for (var i = 0; i < arr.length; i++) {
        var parts = arr[i].split("-");
        var viTri = parts[2];

        var timThay = false;
        for (var j = 0; j < dsViTri.length; j++) {
            if (dsViTri[j] === viTri) {
                dsSoLuong[j]++;
                timThay = true;
                break;
            }
        }

        if (!timThay) {
            dsViTri.push(viTri);
            dsSoLuong.push(1);
        }
    }

    var chuoi = "Số lượng cầu thủ theo vị trí:\n";
    for (var k = 0; k < dsViTri.length; k++) {
        chuoi += "  " + dsViTri[k] + ": " + dsSoLuong[k] + "\n";
    }
    return chuoi;
}

function hasGoalkeeper() {
    for (var i = 0; i < players.length; i++) {
        var parts = players[i].split("-");
        if (parts[2] === "Thủ môn") {
            return true;
        }
    }
    return false;
}

document.getElementById("outputRoster").textContent = printTeamRoster();

document.getElementById("outputCount").textContent = countPlayerByPosition(players);

var coThuMon = hasGoalkeeper();
if (coThuMon) {
    document.getElementById("outputGK").textContent = "Kết quả: true\nĐội có ít nhất 1 thủ môn.";
} else {
    document.getElementById("outputGK").textContent = "Kết quả: false\nĐội không có thủ môn!";
}

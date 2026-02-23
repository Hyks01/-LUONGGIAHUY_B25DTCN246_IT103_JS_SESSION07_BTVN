var playerIds = ["P001", "P002", "P003", "P004", "P005"];
var playerNames = [
    "Nguyễn Văn A",
    "Trần Thị B",
    "Lê Văn C",
    "Phạm Văn D",
    "Hoàng Thị E"
];
var playerJerseyNumbers = [10, 7, 8, 9, 11];

var viTriTim = -1;

function printTeamRoster() {
    var chuoi = "Danh sách đội bóng (" + playerIds.length + " cầu thủ):\n";
    for (var i = 0; i < playerIds.length; i++) {
        chuoi += "  " + (i + 1) + ". " + playerIds[i] + " | " + playerNames[i] + " | Số áo: " + playerJerseyNumbers[i] + "\n";
    }
    return chuoi;
}

function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    for (var i = 0; i < playerIds.length; i++) {
        if (playerIds[i] === playerId) {
            playerNames[i] = newName;
            playerJerseyNumbers[i] = newJerseyNumber;
            return true;
        }
    }
    return false;
}

function hienThi(text) {
    document.getElementById("output").textContent = text;
}

function timCauThu() {
    var ma = document.getElementById("inputMa").value.trim();
    var msgEl = document.getElementById("timMsg");

    if (ma === "") {
        msgEl.textContent = "Vui lòng nhập mã cầu thủ!";
        msgEl.style.color = "#d32f2f";
        document.getElementById("updateSection").style.display = "none";
        return;
    }

    viTriTim = -1;
    for (var i = 0; i < playerIds.length; i++) {
        if (playerIds[i] === ma) {
            viTriTim = i;
            break;
        }
    }

    if (viTriTim === -1) {
        msgEl.textContent = "Không tìm thấy cầu thủ với mã này!";
        msgEl.style.color = "#d32f2f";
        document.getElementById("updateSection").style.display = "none";
    } else {
        msgEl.textContent = "Tìm thấy: " + playerNames[viTriTim] + " | Số áo: " + playerJerseyNumbers[viTriTim];
        msgEl.style.color = "#2e7d32";
        document.getElementById("updateSection").style.display = "block";
        document.getElementById("inputTen").value = playerNames[viTriTim];
        document.getElementById("inputSoAo").value = playerJerseyNumbers[viTriTim];
    }
}

function capNhat() {
    var ten = document.getElementById("inputTen").value.trim();
    var soAo = parseInt(document.getElementById("inputSoAo").value);

    if (ten === "") {
        document.getElementById("tenError").textContent = "Vui lòng nhập tên!";
        return;
    }
    document.getElementById("tenError").textContent = "";

    if (isNaN(soAo) || soAo < 1 || soAo > 99) {
        document.getElementById("soAoError").textContent = "Số áo phải từ 1 đến 99!";
        return;
    }
    document.getElementById("soAoError").textContent = "";

    var ma = playerIds[viTriTim];
    var ketQua = updatePlayerNameAndJersey(ma, ten, soAo);

    if (ketQua) {
        var msgEl = document.getElementById("timMsg");
        msgEl.textContent = "Cập nhật thành công!";
        msgEl.style.color = "#2e7d32";
        document.getElementById("updateSection").style.display = "none";
        document.getElementById("inputMa").value = "";
        hienThi(printTeamRoster());
    }
}

hienThi(printTeamRoster());

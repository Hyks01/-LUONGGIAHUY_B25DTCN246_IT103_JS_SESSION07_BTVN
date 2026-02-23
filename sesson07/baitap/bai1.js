var arrMaCauThu = [];
var arrViTri = [];
var soLuong = 0;
var dem = 0;

var dsViTri = {
    1: "Thủ môn",
    2: "Hậu vệ",
    3: "Tiền vệ",
    4: "Tiền đạo"
};

function printTeamRoster() {
    var chuoi = "";
    chuoi += "Đội bóng hiện tại (" + arrMaCauThu.length + " cầu thủ):\n";
    for (var i = 0; i < arrMaCauThu.length; i++) {
        chuoi += "  " + (i + 1) + ". " + arrMaCauThu[i] + " - " + arrViTri[i] + "\n";
    }
    return chuoi;
}

function findPlayersByPosition(viTri) {
    var arrChiSo = [];
    for (var i = 0; i < arrViTri.length; i++) {
        if (arrViTri[i] === viTri) {
            arrChiSo.push(i);
        }
    }
    return arrChiSo;
}

function kiemTraTrung(ma) {
    for (var i = 0; i < arrMaCauThu.length; i++) {
        if (arrMaCauThu[i] === ma) {
            return false;
        }
    }
    return true;
}

function hienThi(text) {
    document.getElementById("output").textContent = text;
}

function startInput() {
    var n = parseInt(document.getElementById("playerCount").value);

    if (isNaN(n) || n <= 0) {
        document.getElementById("countError").textContent = "Vui lòng nhập số nguyên dương!";
        return;
    }

    document.getElementById("countError").textContent = "";
    soLuong = n;
    dem = 0;
    arrMaCauThu = [];
    arrViTri = [];

    document.getElementById("inputSection").style.display = "block";
    document.getElementById("stepCount").style.display = "none";
    capNhatLabel();
}

function capNhatLabel() {
    document.getElementById("currentPlayerLabel").textContent =
        "Nhập cầu thủ " + (dem + 1) + " / " + soLuong + ":";
}

function addPlayer() {
    var inputMa = document.getElementById("playerId");
    var ma = inputMa.value.trim();
    var chonViTri = document.querySelector('input[name="position"]:checked');

    if (ma === "") {
        document.getElementById("idError").textContent = "Vui lòng nhập mã cầu thủ!";
        return;
    }

    if (!kiemTraTrung(ma)) {
        document.getElementById("idError").textContent = "Mã cầu thủ đã tồn tại! Vui lòng nhập mã khác.";
        return;
    }

    if (!chonViTri) {
        document.getElementById("posError").textContent = "Vui lòng chọn vị trí!";
        return;
    }

    document.getElementById("idError").textContent = "";
    document.getElementById("posError").textContent = "";

    var soViTri = parseInt(chonViTri.value);
    arrMaCauThu.push(ma);
    arrViTri.push(dsViTri[soViTri]);

    dem++;

    inputMa.value = "";
    chonViTri.checked = false;

    if (dem >= soLuong) {
        document.getElementById("inputSection").style.display = "none";
        document.getElementById("searchSection").style.display = "block";
        hienThi(printTeamRoster());
    } else {
        capNhatLabel();
        inputMa.focus();
    }
}

function searchPosition() {
    var chon = document.querySelector('input[name="searchPos"]:checked');
    if (!chon) {
        return;
    }

    var soVT = parseInt(chon.value);
    var tenVT = dsViTri[soVT];

    var arrKQ = findPlayersByPosition(tenVT);

    var ketQua = printTeamRoster();
    ketQua += "\nSố cầu thủ ở vị trí " + tenVT + ": " + arrKQ.length;
    ketQua += "\nCác chỉ số cầu thủ ở vị trí " + tenVT + ": " + arrKQ.join(", ");

    hienThi(ketQua);
}

function resetAll() {
    arrMaCauThu = [];
    arrViTri = [];
    soLuong = 0;
    dem = 0;

    document.getElementById("playerCount").value = "";
    document.getElementById("playerId").value = "";
    document.getElementById("countError").textContent = "";
    document.getElementById("idError").textContent = "";
    document.getElementById("posError").textContent = "";

    var radios = document.querySelectorAll('input[type="radio"]');
    for (var i = 0; i < radios.length; i++) {
        radios[i].checked = false;
    }

    document.getElementById("stepCount").style.display = "block";
    document.getElementById("inputSection").style.display = "none";
    document.getElementById("searchSection").style.display = "none";
    hienThi("Chưa có dữ liệu...");
}

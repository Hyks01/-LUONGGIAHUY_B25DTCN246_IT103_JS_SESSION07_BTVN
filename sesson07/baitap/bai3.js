var players = [];
var soLuong = 0;
var dem = 0;

var dsViTri = {
    1: "Thủ môn",
    2: "Hậu vệ",
    3: "Tiền vệ",
    4: "Tiền đạo"
};

function printTeamRoster() {
    var chuoi = "Danh sách đội bóng (" + players.length + " cầu thủ):\n";
    for (var i = 0; i < players.length; i++) {
        var parts = players[i].split("-");
        var ma = parts[0];
        var ten = parts[1];
        var viTri = parts[2];
        chuoi += "  " + (i + 1) + ". Mã: " + ma + " | Tên: " + ten + " | Vị trí: " + viTri + "\n";
    }
    return chuoi;
}

function pushPlayer(name, position) {
    players.push(name + "-" + position);
}

function kiemTraMaTrung(ma) {
    for (var i = 0; i < players.length; i++) {
        var parts = players[i].split("-");
        if (parts[0] === ma) {
            return true;
        }
    }
    return false;
}

function hienThi(text) {
    document.getElementById("output").textContent = text;
}

function batDauNhap() {
    var n = parseInt(document.getElementById("soLuong").value);

    if (isNaN(n) || n <= 0) {
        document.getElementById("countError").textContent = "Vui lòng nhập số nguyên dương!";
        return;
    }

    document.getElementById("countError").textContent = "";
    soLuong = n;
    dem = 0;
    players = [];

    document.getElementById("inputSection").style.display = "block";
    document.getElementById("stepCount").style.display = "none";
    capNhatLabel();
}

function capNhatLabel() {
    document.getElementById("lblCauThu").textContent =
        "Nhập cầu thủ " + (dem + 1) + " / " + soLuong + ":";
}

function themCauThu() {
    var ma = document.getElementById("inputMa").value.trim();
    var ten = document.getElementById("inputTen").value.trim();
    var chonVT = document.querySelector('input[name="viTri"]:checked');

    document.getElementById("maError").textContent = "";
    document.getElementById("tenError").textContent = "";
    document.getElementById("vtError").textContent = "";

    if (ma === "") {
        document.getElementById("maError").textContent = "Vui lòng nhập mã cầu thủ!";
        return;
    }

    if (kiemTraMaTrung(ma)) {
        document.getElementById("maError").textContent = "Mã cầu thủ đã tồn tại!";
        return;
    }

    if (ten === "") {
        document.getElementById("tenError").textContent = "Vui lòng nhập tên cầu thủ!";
        return;
    }

    if (!chonVT) {
        document.getElementById("vtError").textContent = "Vui lòng chọn vị trí!";
        return;
    }

    var soVT = parseInt(chonVT.value);
    var tenVT = dsViTri[soVT];

    pushPlayer(ma + "-" + ten, tenVT);

    dem++;

    document.getElementById("inputMa").value = "";
    document.getElementById("inputTen").value = "";
    chonVT.checked = false;

    if (dem >= soLuong) {
        document.getElementById("inputSection").style.display = "none";
        hienThi(printTeamRoster());
    } else {
        capNhatLabel();
        document.getElementById("inputMa").focus();
    }
}

function lamLai() {
    players = [];
    soLuong = 0;
    dem = 0;

    document.getElementById("soLuong").value = "";
    document.getElementById("inputMa").value = "";
    document.getElementById("inputTen").value = "";
    document.getElementById("countError").textContent = "";
    document.getElementById("maError").textContent = "";
    document.getElementById("tenError").textContent = "";
    document.getElementById("vtError").textContent = "";

    var radios = document.querySelectorAll('input[type="radio"]');
    for (var i = 0; i < radios.length; i++) {
        radios[i].checked = false;
    }

    document.getElementById("stepCount").style.display = "block";
    document.getElementById("inputSection").style.display = "none";
    hienThi("Chưa có dữ liệu...");
}

var players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];

function getAllPositions() {
    var dsViTri = [];
    for (var i = 0; i < players.length; i++) {
        var parts = players[i].split("-");
        var viTri = parts[2];

        var biTrung = false;
        for (var j = 0; j < dsViTri.length; j++) {
            if (dsViTri[j] === viTri) {
                biTrung = true;
                break;
            }
        }

        if (!biTrung) {
            dsViTri.push(viTri);
        }
    }
    return dsViTri;
}

function findPlayersWithLongestName() {
    var tenDaiNhat = "";
    var doDaiMax = 0;

    for (var i = 0; i < players.length; i++) {
        var parts = players[i].split("-");
        var ten = parts[1];

        if (ten.length > doDaiMax) {
            doDaiMax = ten.length;
            tenDaiNhat = ten;
        }
    }
    return tenDaiNhat;
}

function countPlayersStartingWithLetter(letter) {
    var dem = 0;
    var chuHoa = letter.toUpperCase();

    for (var i = 0; i < players.length; i++) {
        var parts = players[i].split("-");
        var ten = parts[1];
        var chuDau = ten.charAt(0).toUpperCase();

        if (chuDau === chuHoa) {
            dem++;
        }
    }
    return dem;
}

var viTriArr = getAllPositions();
var chuoi1 = "Các vị trí duy nhất trong đội:\n";
chuoi1 += "[" + viTriArr.join(", ") + "]\n";
chuoi1 += "Tổng: " + viTriArr.length + " vị trí";
document.getElementById("outputPositions").textContent = chuoi1;

var tenDai = findPlayersWithLongestName();
var chuoi2 = "Cầu thủ có tên dài nhất:\n";
chuoi2 += tenDai + " (" + tenDai.length + " ký tự)";
document.getElementById("outputLongest").textContent = chuoi2;

var dsKiemTra = ["N", "T", "L", "P", "H", "V", "Đ"];
var chuoi3 = "Số lượng cầu thủ theo chữ cái đầu tên:\n";
for (var i = 0; i < dsKiemTra.length; i++) {
    var soLuong = countPlayersStartingWithLetter(dsKiemTra[i]);
    if (soLuong > 0) {
        chuoi3 += "  Chữ '" + dsKiemTra[i] + "': " + soLuong + " cầu thủ\n";
    }
}
document.getElementById("outputLetter").textContent = chuoi3;

/*
    Hàm (function): là một khối chứa mã code thực hiện một chức năng cụ thể
    VD: xây dựng ứng dụng quản lý sinh viên
    _ hàm thêm sinh viên
    _ hàm xóa sinh viên
    _ hàm cập nhật sinh viên
    _ hàm tìm kiếm sinh viên
    _ hàm sắp xếp sinh viên
    _ hàm phân trang sinh viên...

    Lợi ích của việc dùng hàm:
        + tổ chức code gọn gàng , dễ bảo trì

    CÁCH KHAI BÁO VÀ SỬ DỤNG HÀM
    1. function declaration
        function TÊN_HÀM (){
            // đi viết logic
        }
    2. function expression
        const||var||let TÊN_BIẾN= function renderStudent(){
        }
    3. arrow function
    4.  function IIFE

    MUỐN SỬ DỤNG ĐƯỢC HÀM THÌ PHẢI GỌI HÀM!
    1. declaration _ TÊN_HÀM()
    2. expression  _ TÊN_BIẾN()
    2. arrow function _ TÊN_BIẾN()

*/
function sayHello() {
    console.log("xin chào!");
}
sayHello();

let students = ["thu", "lan", "ngoc", "linh"];
const result = function renderStudent() {
    for (let i = 0; i < students.length; i++) {
        document.write(`sinh viên ${i + 1}: ${students[i]} <br>`);
    }
};
result();

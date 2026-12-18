// bai 2: Viết hàm kiểm tra loại học sinh theo điểm trung bình biết (bài toán thực té thang điểm từ 0-10)
// điểm trung bình nhỏ hơn 5 la HS trung bình
// điểm trung bình từ 5 - nhỏ hơn 6.5 la HS trung khá
// điểm trung bình từ  6.5 nhỏ hơn 8.5  la HS giỏi ,
// (yeu cầu 1 trong 3 môn phải có 1 môn có điểm từ  9.0 đổ lên)
// điểm trung bình từ 8.5 - 10  la HS trung xuất sắc

function checkStudentType(a, b, c) {
    let average = (a + b + c) / 3;
    if (average < 5) {
        console.log("Học sinh trung bình");
    } else if (average < 6.5) {
        console.log("Học sinh trung bình khá");
    } else if (average < 8.5) {
        console.log("Học sinh giỏi");
    } else if (a >= 9 || b >= 9 || c >= 9) {
        console.log("Học sinh xuất sắc");
    } else {
        console.log("Học sinh giỏi");
    }
}
let student1 = checkStudentType(4, 5, 6);
let student2 = checkStudentType(5, 6, 7);
let student3 = checkStudentType(7, 8, 9);
let student4 = checkStudentType(9, 10, 10);
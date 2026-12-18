// Đây là kiểu dũ liệu list
//x = [1,-1,4,5,6,7,8,6,4,6,7,8,5,5,7,8]
//  console.log(x)
//let fruit =  [1,6,"banana", "strawberry", 9, "coconut", "watermelon"]
//console.log(fruit.length)
//console.log(fruit[fruit.length - 1])
// index : 0, 1, 2, 3, 4
// element: 1, 2, "Three", true, null

// Empty Array
// let x = []

// Duyệt mảng, in phần tử lấy tên biến [giá trị index]
// console.log(fruit[3])

//for (let i = 0; i < fruit.length; i++) {
//    console.log(fruit[i])
//}

//Thêm phần tử
//Lệnh Push sẽ đây phần tử vào cuối mảng
//fruit.push("apple")
//console.log(fruit)

// Thêm phần tử vào đúng vị trí mong muốn
//Sau lệnh splice (start-index, end-index, giá trị cần chèn)
//fruit.splice(0,4,"Tomato")
//console.log(fruit)

// Đè dữ liệu
//fruit[3] = "pear"
//console.log(fruit)

// Duyệt mảng, in phần tử lấy tên biến [giá trị index]
// console.log(fruit[3])

//Tìm kiếm index
//Lệnh index sẽ trả kết quả là STT đầu tiên trùng khớp dữ liệu
// console.log(fruit.indexOf("orange"))

let Person = {
    id : "000001",
    name : "Khôi Nguyên",
    age : 14,
    job : "Student"
}

//console.log(Person.job)

//Duyệt mảng
//for (let key in Person) {
//    console.log("Key là: " , key, "value là: ",Person[key])
//}

//Thêm key và value
// Person.gender = "Male"
// console.log(Person.gender)
// if ("birthday" in Person) {
//     console.log("Key tồn tại")
// } else {
//     console.log("Key không tồn tại")
// }

if (Person.hasOwnProperty("gender")) {
    console.log("True")
} else {
    console.log("False")
}

// // bai1: viết hàm kiểm tra xem số đó có phải số nguyên tố hay không
function isPrime(number) {
    if (number < 2) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i == 0) {
            console.log("Số " + number + " không phải là số nguyên tố");
        }
    }
    console.log("Số " + number + " là số nguyên tố");
}
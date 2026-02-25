let orders = [ 
    "Đơn hàng A",
    "Đơn hàng B",
    "Đơn hàng C",
    "Đơn hàng D",
    "Đơn hàng E",
];

let revenues = [1500 , 2800 , 1200 , -500 , 3200];
// yêu cầu 1 : kiểm tra dòng tiền 

let donHangAm = revenues.some(revenue => revenue < 0);

let allAbove500 = revenues.every(revenue => revenue > 500);

console.log("Có đơn hàng âm:", donHangAm);
console.log("Tất cả trên 500:", allAbove500);


// yêu cầu 2 : tính lợi nhuận ròng 
let netProfits = revenues.map(x=> x*0.9);
console.log("netProfits",netProfits);



let studentName ="Quý, Nam, Lan, Hùng, Nam";
let students = [];

students = studentName.split(",");
console.log(`${students}`);

let studenttt = students.reverse();
console.log(`${studenttt}`);

for ( let i = 0; i < students.length; i++){
    if( studentName.includes("Lan")){
        console.log("Tên Lan tồn tại trong mảng");
        break;
    }else{
        console.log("Tên lan không tồn tại trong mảng");       
    }        
}

for (let i = 0; i < students.length; i++){
    i = studentName.indexOf("Nam");
    console.log(` Vị trí của Nam là ${i-1} `);
}



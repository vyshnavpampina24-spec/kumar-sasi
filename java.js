/*function getGrade(marks) {
    if (marks >= 90) {
        return "A";
    } else if (marks >= 75) {
        return "B";
    } else if (marks >= 50) {
        return "C";
    } else {
        return "Fail";
    }
}
let studentMarks = 82;
let grade = getGrade(studentMarks);
console.log("Marks: " + studentMarks);
console.log("Grade: " + grade);*/


let prices = [200,300,150,400];
let total = 0;
for(let i=0;i<prices.length;i++){
    total += prices[i];
}
let discount = 0;
if(total > 1000)
{
   discount = total * 0.10;
}
let finalAmount = total - distance;

console.log("Total: ",total);
console.log("discount: ",discount);
console.log("Final amount",finalAmount);



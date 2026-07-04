/*document.getElementById("heading1").innerHTML = "DOM IS THE DUMMY";
let p = document.getElementById("paragraph1");
p.innerHTML = "DOM is dumb";
function addRow() {
    let table = document.getElementById("table");
    let newRow = table.insertRow();
    let cell1 = newRow.insertCell(0);
    let cell2 = newRow.insertCell(1);
    let cell3 = newRow.insertCell(2);
    cell1.innerHTML = "04";
    cell2.innerHTML = "Kumar";
    cell3.innerHTML = "HH";
}
addRow();
console.log(document);
*/
/*
let arr = [12,13,14,15,16,116]
for(let x of arr){
    if(x%2==0){
        console.log(x);
    }
}*/
let arr = [12,13,14,15,16,17]
console.log("length",arr.length);
arr.push(55);
console.log("Push element",arr);
arr.pop();
console.log("pop element",arr);


function plotGraph(){

let canvas=document.getElementById("graphCanvas");
let ctx=canvas.getContext("2d");

ctx.clearRect(0,0,canvas.width,canvas.height);

let func=document.getElementById("functionInput").value;

ctx.beginPath();

for(let x=-10;x<=10;x+=0.1){

let y;

try{
y=eval(func);
}catch{
alert("Invalid Function");
return;
}

let canvasX=300 + x*20;
let canvasY=200 - y*20;

if(x==-10)
ctx.moveTo(canvasX,canvasY);
else
ctx.lineTo(canvasX,canvasY);

}

ctx.strokeStyle="red";
ctx.lineWidth=2;
ctx.stroke();
}
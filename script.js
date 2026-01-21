let btn=document.getElementsByClassName("button");
for(let i=0;i<20;i++){
btn[i].addEventListener("mouseenter",function()
{
    this.style.backgroundColor="white";
     this.querySelector("p").style.color = "black";
}
)
btn[i].addEventListener("mouseleave",function()
{
    this.style.backgroundColor="rgb(89, 87, 87)";  
     this.querySelector("p").style.color = "white";   
}
)
}
let equalbutton=document.getElementById("eq");
equalbutton.addEventListener("mouseenter",function()
{
    equalbutton.style.backgroundColor="white";
}
)
equalbutton.addEventListener("mouseleave",function()
{
    equalbutton.style.backgroundColor="rgb(189, 131, 22)";     
}
)
let upper=document.querySelector("#upper p");
let AC=document.getElementById("ac");
let DEL=document.getElementById("del");
let EQ=document.getElementById("eq");
for(let i=0;i<btn.length;i++){
btn[i].addEventListener("click",function()
{
    let operand=this.querySelector("p").innerText;
    if(upper.innerText=="0" && operand!="AC" && operand!="DEL" && operand!="=")
    {
        upper.innerText=operand;
    }
    else if(operand!="AC" && operand!="DEL" && operand!="=")
    {
        upper.innerText+=operand;
    }
}
)
}
AC.addEventListener("click",function()
{
    upper.innerText="0";
}
)
DEL.addEventListener("click",function()
{
   upper.innerText= upper.innerText.slice(0,-1);
}
)
EQ.addEventListener("click",function()
{
    upper.innerText=eval(upper.innerText);
})


function butclk(val){
    document.getElementById("text").value+=val
}
function butclr(){
    document.getElementById("text").value=""
}
function equal(){
    var temp=document.getElementById("text").value
    var res=eval(temp)
    document.getElementById("text").value=res
}
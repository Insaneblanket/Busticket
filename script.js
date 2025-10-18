let total = 0;
let clicks = 0;
const maxClicks = 5;
function price(button,value){

    if(clicks < maxClicks){
        total += value;
        clicks++;
        button.disabled = true;
        document.getElementById("grand-total").innerHTML = "BDT" + total; 
        document.getElementById("total-price").innerHTML = "BDT" + total;
    }
    if(clicks === maxClicks){
        disableRemainingButtons();  
    }
}



function nonext(){
    if(clicks == 0)
        document.getElementById("nonext-text").innerHTML = "Please select your seats!Click on the seat number."
}
function discount(){
    let coupon = document.getElementById("discount-input").value.trim().toUpperCase();
    let discountTotal = total
    if(coupon == "NEW15"){
        discountTotal = total - total * 0.15;
    }
    else if(coupon === "COUPLE20"){
        discountTotal = total - total * 0.2;
    }
    else{
        document.getElementById("nonext-text").innerHTML = "Invalid Coupon Code"
    }
    return
    
}
document.getElementById("grand-total").innerHTML = discountTotal;
document.getElementById("nonext-text").innerHTML = "Coupon Applied!"
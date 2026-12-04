function covertvalue(){

    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    if(dollar==""){
        result.innerHTML = "Enter value";
    }else if (isNaN(dollar)) {
        result.innerHTML = "Enter Number not Text";
    }else if (dollar<0){
        result.innerHTML = "Enter positive value";
    }else if (dollar==0){
        result.innerHTML = "Enter Number rather than Zero";
    }else{
        result.innerHTML = dollar * 60 +" Egyption Pound";  
    }

    return false;
}
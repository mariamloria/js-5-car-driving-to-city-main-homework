// function fuel(){

// }
// arrow
let fuel = () =>{
    let fuelamount = document.getElementById("amount").value;
    console.log(fuelamount);
    
    let flip=document.getElementById("car").style.transform="scaleX(-1)";

    if(fuelamount<10){
        window.alert("ჩაამატეთ საწვავი");
    }else if(fuelamount<15 && fuelamount >=10){
        document.getElementById("gori").style.backgroundColor = "green";
        document.getElementById("kutaisi").style.backgroundColor = "blue";
        document.getElementById("xashuri").style.backgroundColor = "blue";
        document.getElementById("batumi").style.backgroundColor = "blue";

        document.getElementById("car").style.left="280px";
        if(flip = true){
            document.getElementById("car").style.transform="scaleX(1)";
        }
    }else if(fuelamount<25 && fuelamount >=15){
        document.getElementById("xashuri").style.backgroundColor = "green";
        document.getElementById("kutaisi").style.backgroundColor = "blue";
        document.getElementById("gori").style.backgroundColor = "blue";
        document.getElementById("batumi").style.backgroundColor = "blue";

        document.getElementById("car").style.left="560px";
        if(flip = true){
            document.getElementById("car").style.transform="scaleX(1)";
        }
    }else if(fuelamount<40 && fuelamount >=25){
        document.getElementById("kutaisi").style.backgroundColor = "green";
        document.getElementById("gori").style.backgroundColor = "blue";
        document.getElementById("xashuri").style.backgroundColor = "blue";
        document.getElementById("batumi").style.backgroundColor = "blue";
        document.getElementById("car").style.left="840px";
        if(flip = true){
            document.getElementById("car").style.transform="scaleX(1)";
        }
    }else if(fuelamount == 40){
        document.getElementById("batumi").style.backgroundColor = "green";
        document.getElementById("kutaisi").style.backgroundColor = "blue";
        document.getElementById("gori").style.backgroundColor = "blue";
        document.getElementById("xashuri").style.backgroundColor = "blue";

        document.getElementById("car").style.left="1120px";
        if(flip = true){
            document.getElementById("car").style.transform="scaleX(1)";
        }
    }else if (fuelamount<80 && fuelamount >=40){
        document.getElementById("batumi").style.backgroundColor = "blue";
        document.getElementById("kutaisi").style.backgroundColor = "blue";
        document.getElementById("gori").style.backgroundColor = "blue";
        document.getElementById("xashuri").style.backgroundColor = "blue";

        document.getElementById("car").style.transform="scaleX(-1)";
        document.getElementById("car").style.left="280px";

    }
}
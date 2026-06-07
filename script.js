let name = document.getElementById("text")
let number = document.getElementById("number")
let btn = document.getElementById("submit")

// let result = document.getElementById("gpa")

let handleClick = () => {

    document.write("Name : " + name.value  )
    document.write ("  Number : " + number.value)

    if (number.value >= 80){
        document.write(" Grade :  A+");
    }
    else if ( number.value >= 70){
        document.write(" Grade :  A");
    }
    else if ( number.value >= 60){
        document.write(" Grade :  A-");
    }
    else if ( number.value >= 50){
        result.innerHTML = "B"
    }
    else if ( number.value >= 40){
        document.write(" Grade :  C");
    }
    else if ( number.value >= 33){
        document.write(" Grade :  D");
    }
    else {
        document.write = "Fail"
    }

}


let namee = document.getElementById("nam")
let numberr = document.getElementById("num")
let click = document.getElementById("sub")

let result = document.getElementById("gpa")
let handleClic = () => {
    if (numberr.value >= 80){
        result.innerText = "A+"
    }
    else if (numberr.value >= 70){
        result.innerText = "A"
    }
    else if (numberr.value >= 60){
        result.innerText = "A-"
    }
    else if (numberr.value >= 50){
        result.innerText = "B"
    }
    else if (numberr.value >= 40){
        result.innerText = "C"
    }
    else if (numberr.value >= 33){
        result.innerText = "D"
        
    }
    else{
        result.innerText = "Fail"
    }
}
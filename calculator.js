let input = document.querySelector(".display");
let buttons = document.querySelectorAll("button");
let res = "";

let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener("click", (e) => {
        const operators = ["+", "-", "*", "/"];
        if(e.target.value == "x"){
            e.target.value = "*"
        }
        if (e.target.innerHTML == "=") {
            try {
                res = res.replace(/x/g, "*")
                res = eval(res);
                input.value = res;
            } catch (error) {
                input.value = "NaN";
                res = "";
            }
        }
        else if (e.target.innerHTML == "AC") {
            res = "";
            input.value = res;
            return;
        }
        else if (e.target.innerHTML == "DEL") {
            res = res.substring(0, res.length - 1);
            input.value = res;
            return;
        }
        else {
            res += e.target.innerHTML;
            input.value = res;
        }
    })
});
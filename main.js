let num1 = document.querySelector("#num-1");
let num2 = document.querySelector("#num-2");
let result = document.querySelector("#result");
let plus = document.querySelector(".add");
let minus = document.querySelector(".sub");
let multi = document.querySelector(".mul");
let divi = document.querySelector(".div");


plus.addEventListener("click", function () {
    result.textContent = Number(num1.value) + Number(num2.value);
    console.dir(num1.value);
});

minus.addEventListener("click", function () {
    result.textContent = Number(num1.value) - Number(num2.value);
});

multi.addEventListener("click", function () {
    result.textContent = Number(num1.value) * Number(num2.value);
});

divi.addEventListener("click", function () {
    result.textContent = Number(num1.value) / Number(num2.value);
});


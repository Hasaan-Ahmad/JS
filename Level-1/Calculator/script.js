const buttons = document.querySelectorAll(".btn");
let displayMain = document.querySelector(".current-operation")
let numbers_String = ""
let firstNumber = null;
let secondNumber = null;
let operation = null;
let result;
let percentage;
let justCalculated = false;

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        if(button.textContent === 'AC')
        {
            justCalculated = false;
            numbers_String = "";
            firstNumber = null;
            secondNumber = null;
            operation = null;
            result = null;
            displayMain.textContent = "0";
        }
        else if(button.classList.contains('btn-delete'))
        {
            numbers_String = numbers_String.slice(0, -1);
            displayMain.textContent = numbers_String || "0"
        }
        else if (button.textContent === ".") 
        {
            if (!numbers_String.includes(".")) 
            {
                numbers_String = numbers_String + "."
                displayMain.textContent = numbers_String;
            }
        }
        else if(button.textContent === "%"){
            firstNumber = Number(numbers_String);
            percentage = firstNumber / 100;
            result = percentage;
            displayMain.textContent = result;
            numbers_String = String(result);
        }
        else if(button.classList.contains('btn-operator')){
            firstNumber = Number(numbers_String);
            operation = button.textContent;
            numbers_String = ""
        }
        else if(button.classList.contains("btn-equal")){
            secondNumber = Number(numbers_String);
            if(operation === '+'){
                result = firstNumber + secondNumber
                displayMain.textContent = result
                justCalculated = true;
                firstNumber = null;
                secondNumber = null;
                numbers_String = String(result);
                operation = null;

            }
            else if(operation === '−'){
                result = firstNumber - secondNumber;
                displayMain.textContent = result;
                justCalculated = true;
                firstNumber = null;
                secondNumber = null;
                numbers_String = String(result)
                operation = null;
            }
            else if(operation === '×'){
                result = firstNumber * secondNumber;
                displayMain.textContent = result;
                justCalculated = true;
                firstNumber = null;
                secondNumber = null;
                numbers_String = String(result);
                operation = null;
            }
            else if(operation === '÷'){
                if(secondNumber === 0){
                    displayMain.textContent = "Cannot Devide By Zero"
                }
                else{
                    result = firstNumber / secondNumber;
                    displayMain.textContent = result;
                    firstNumber = null;
                    secondNumber = null;
                    numbers_String = String(result);
                    operation = null;
                }
                
            }
        }
        else
        {
            numbers_String = numbers_String + button.textContent;
            displayMain.textContent = numbers_String;

        }
    });
});

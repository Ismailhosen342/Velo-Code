//Calculator Project

$w.onReady(function () {

    //Input a value
    //Select an operator (add, subtract, multiply, divide)
    //Calculate
    //Display result 

    $w("#operator").text = "";
    $w("#result").text = "";

    $w("#addButton").onClick(() => {
        $w("#operator").text = "+";
        const firstNumber = Number($w("#firstNumber").value);
        const secondNumber = Number($w("#secondNumber").value)
        const result = firstNumber + secondNumber;
        $w("#result").text = result.toString();
    })

    $w("#subtractButton").onClick(() => {
        $w("#operator").text = "-";
        const firstNumber = Number($w("#firstNumber").value);
        const secondNumber = Number($w("#secondNumber").value)
        const result = firstNumber - secondNumber;
        $w("#result").text = result.toString();
    })

    $w("#multiplyButton").onClick(() => {
        $w("#operator").text = "x";
        const firstNumber = Number($w("#firstNumber").value);
        const secondNumber = Number($w("#secondNumber").value)
        const result = firstNumber * secondNumber;
        $w("#result").text = result.toString();
    })

    $w("#divideButton").onClick(() => {
        $w("#operator").text = ":";
        const firstNumber = Number($w("#firstNumber").value);
        const secondNumber = Number($w("#secondNumber").value)
        const result = firstNumber / secondNumber;
        $w("#result").text = result.toString();
    })

});
$w.onReady(function () {

    //event listener for button click
    $w("#addButton").onClick(() => {
        //get the value of the counter display
        const counterValue = $w("#counter").text; //"0" => 0
        //convert the countervalue to a number and add 1
        const counterPlusOne = Number(counterValue) + 1;
        //convert the new counter value back to a string and assign it to the text
        $w("#counter").text = counterPlusOne.toString();
    })

    $w("#subtractButton").onClick(() => {
        const counterValue = $w("#counter").text; //"0" => 0
        const counterMinusOne = Number(counterValue) - 1;
        $w("#counter").text = counterMinusOne.toString();
    })

});
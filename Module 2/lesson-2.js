$w.onReady(function () {

    //Selects the #blueBox element and applies a collapse method
    $w("#blueBox").collapse()

    //Logs the value of the #blueBox element's collapsed property
    console.log($w("#blueBox").collapsed);

});
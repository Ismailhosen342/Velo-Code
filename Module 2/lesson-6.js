import wixWindowFrontend from 'wix-window-frontend';

$w.onReady(function () {

    //Conditionally write code for elements that don't appear on Mobile
    $w("#image1").collapse();
    if (wixWindowFrontend.formFactor === "Desktop") {
        $w("#image2").collapse();
    }
    $w("#image3").collapse();

});
$w.onReady(function () {

    //event listener set up using the elements method
    $w("#myEventListeningInput").onClick((event) => {
        //setting the value by tapping into the event parameter
        event.target.value = "I've been clicked";

        //setting the value by selecting the element
        $w("#myEventListeningInput").value = "I've been clicked"
    })

});

//event handler set up in the element side panel
export function myEventListeningInput_click(event) {
    $w("#myEventListeningInput").value = "I've been clicked"
}
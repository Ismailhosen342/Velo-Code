$w.onReady(function () {

    //Set the input value
    $w("#myFirstTextInput").value = "New Value";

    //set the input placeholder
    $w("#myFirstTextInput").placeholder = "New Placeholder";

    //set the input label
    $w("#myFirstTextInput").label = "New label"

    //get input values on change
    $w("#myFirstTextInput").onChange(() => {
        const myFirstInputValue = $w("#myFirstTextInput").value;
        console.log(myFirstInputValue);
    })

    $w("#myFirstDropdown").onChange(() => {
        const myFirstDropdownValue = $w("#myFirstDropdown").value;
        console.log(myFirstDropdownValue);
    })

    $w("#myFirstCheckbox").onChange(() => {
        const myFirstCheckboxIsChecked = $w("#myFirstCheckbox").checked;
        console.log(myFirstCheckboxIsChecked);
    })

    $w("#myFirstDatePicker").onChange(() => {
        const myFirstDate = $w("#myFirstDatePicker").value;
        console.log(myFirstDate);
    })

});
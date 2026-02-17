//Forms best practices
import wixData from 'wix-data';

$w.onReady(function () {

    //Validation
    //Other Best Practices:
    /*
    1. Success and Error Message
    2. Loader
    3. Submit button disable
    4. Scroll to
    */

    // $w("#exampleInput").required = true;

    // const isValid = $w("#exampleInput").valid;
    // console.log(isValid);

    // const validationMessage = $w("#exampleInput").validationMessage;
    // console.log(validationMessage);

    // const validityObject = $w("#exampleInput").validity;
    // console.log(validityObject);

    $w("#exampleInput").onCustomValidation((value, reject) => {
        //Only words that start with J are valid 
        //value === "Bob" > "B" > "b"
        //value === "John" > "J" > "j"
        //value === "john" > "j" > "j"
        const formattedValue = value.substring(0, 1).toLowerCase();
        console.log(value, formattedValue)
        if (formattedValue !== "j") {
            reject("Value must start with the letter j")
        }
    })

    $w("#resetButton").onClick(() => {
        $w("#exampleInput").resetValidityIndication();
    })

    $w("#updateButton").onClick(() => {
        $w("#exampleInput").updateValidityIndication();
    })

    $w("#submitButton").onClick(() => {
        $w("#successMessage").hide();
        $w("#errorMessage").hide();
        $w("#loader").show();
        $w("#submitButton").disable();

        if ($w("#exampleInput").valid) {
            //inserting to database...
            const item = {
                example: $w('#exampleInput').value,
            }
            wixData.insert("exampleCollection", item)
                .then(() => {
                    //success
                    $w("#successMessage").show();
                    setTimeout(() => {
                        $w("#successMessage").hide();
                    }, 1000);
                    $w('#loader').hide();
                    $w("#submitButton").enable();
                })
                .catch((error) => {
                    //error
                    $w("#errorMessage").text = "There was a problem submitting to the database";
                    $w("#errorMessage").show();
                    $w('#loader').hide();
                    $w("#submitButton").enable();
                })

        } else {
            $w("#errorMessage").text = "Please fill out the form correctly";
            $w("#errorMessage").show();
            $w('#loader').hide();
            $w("#submitButton").enable();
            $w("#exampleInput").scrollTo();
        }

    })

    $w("#exampleInput").onChange(() => {
        $w("#successMessage").hide();
        $w("#errorMessage").hide();
    })

});
//Project - Camp Application Form part 2
/*
REQUIREMENTS:
1. Add custom validation to 2 inputs
2. Add validation logic to submit event listener
3. Add form best pratices (success and error messages, loader, disable submit button, scroll to top)
*/

import wixData from 'wix-data';

$w.onReady(function () {

    //custom validation for camper input
    $w("#camperNameInput").onCustomValidation((value, reject) => {
        const pattern = /^[A-Z][a-z]*\s[A-Z][a-z]*$/;
        if (!pattern.test(value)) {
            reject("Camper name needs to have two capitilized words");
        }
    })

    //custom validation for birthday date picker
    $w("#birthdayDatePicker").onCustomValidation((value, reject) => {
        const now = new Date();
        const thisYear = now.getFullYear();
        //console.log(thisYear);

        const inputDate = new Date(value);
        const birthYear = inputDate.getFullYear();
        //console.log(birthYear);
        if (thisYear - birthYear < 14) {
            //console.log("rejected")
            reject("Camper must be at least 14 years old")
        }
    })

    //submit button onclick event listener
    $w("#submitButton").onClick(() => {

        //hide all of the form messages
        $w("#loader").show();
        $w("#successMessage").hide();
        $w("#errorMessage").hide();
        $w("#submitButton").disable();

        //check validity of all required inputs
        if (
            $w("#camperNameInput").valid &&
            $w("#parentEmailInput").valid &&
            $w("#gradeInput").valid &&
            $w("#birthdayDatePicker").valid &&
            $w("#genderRadioButtons").valid &&
            $w("#termsCheckbox").valid
        ) {
            //if all are valid submit the form
            const formSubmission = {
                camperName: $w("#camperNameInput").value,
                email: $w("#parentEmailInput").value,
                grade: Number($w("#gradeInput").value),
                birthday: $w("#birthdayDatePicker").value,
                gender: $w("#genderRadioButtons").value,
                medicalHistory: $w("#medicalHistoryInput").value,
                terms: $w("#termsCheckbox").checked
            }

            wixData.insert("CamperForm", formSubmission)
                .then((result) => {
                    console.log(result);
                    $w("#successMessage").show();
                    $w("#loader").hide();
                    $w("#submitButton").enable();
                })
                .catch((error) => {
                    console.log(error);
                    $w("#errorMessage").text = "There was a problem submitting your form please try again"
                    $w("#errorMessage").show();
                    $w("#loader").hide();
                    $w("#submitButton").enable();
                })
        } else {
            //if not all inputs are valid display an error message and DONT submit the form
            $w("#errorMessage").text = "Please fill out all of the required fields";
            $w("#errorMessage").show();
            $w("#camperNameInput").scrollTo();
            $w("#loader").hide();
            $w("#submitButton").enable();
        }

    })

});
//Project - Camp Application Form
/*
FIELDS:

Name
Email
Grade
Birthday
Gender
Medical
Accept terms

STEPS: 
1. Add collection fields
2. Lay out inputs on canvas
3. Write code
4. Test, test, test!
*/
import wixData from 'wix-data';

$w.onReady(function () {

    $w("#submitButton").onClick(() => {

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
            })
            .catch((error) => {
                console.log(error);
            })

    })

});
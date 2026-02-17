import wixData from 'wix-data';
import { authentication } from 'wix-members';
import wixLocationFrontend from 'wix-location-frontend';

$w.onReady(function () {

    async function registerMember() {
		$w("#errorMessage").hide();
		$w("#loader").show();
		$w("#signupButton").disable();
        const isValid = validateForm();
        if (!isValid) {
            displayErrorMessage("Please fill out all the fields")
            return;
        }

        try {
            const email = $w("#emailInput").value;
            const password = $w("#passwordInput").value;
            const registeredMember = await authentication.register(email, password);
            console.log(registeredMember);
            await saveMemberProfile();
			$w("#loader").hide();
			$w("#signupButton").enable();
			wixLocationFrontend.to("/");
        } catch (error) {
            console.log(error);
            displayErrorMessage(error.toString())
        }

    }

    async function saveMemberProfile() {
        const username = $w("#usernameInput").value;
        const interests = $w("#interestsSelectionTags").value;

        const toInsert = {
            username,
            topics: interests,
        }
        const insertedMember = await wixData.insert("Profiles", toInsert);
        console.log(insertedMember);
    }

    function validateForm() {
        const valid =
            $w("#usernameInput").valid &&
            $w("#emailInput").valid &&
            $w("#passwordInput").valid &&
            $w("#interestsSelectionTags").valid

        return valid;
    }

    async function populateInterests() {
        const topicsQueryResult = await wixData.query("Topics").find();
        const topics = topicsQueryResult.items;
        $w("#interestsSelectionTags").options = topics.map((topic) => ({
            label: topic.title,
            value: topic.title,
        }))
		$w("#interestsSelectionTags").resetValidityIndication();
    }

    function displayErrorMessage(errorMessage) {
        $w("#errorMessage").text = errorMessage;
        $w("#errorMessage").show();
		$w("#loader").hide();
		$w("#signupButton").enable();
    }

    populateInterests();

    $w("#signupButton").onClick(registerMember);

});
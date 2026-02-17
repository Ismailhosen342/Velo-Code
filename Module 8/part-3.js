import { authentication } from 'wix-members';
import wixLocationFrontend from 'wix-location-frontend';

$w.onReady(function () {

    async function loginMember() {
        $w("#errorMessage").hide();
        $w("#loginButton").disable();
        $w("#loader").show();
        try {
            const email = $w("#emailInput").value;
            const password = $w("#passwordInput").value;
            const loggedInMember = await authentication.login(email, password);
            console.log(loggedInMember);
            wixLocationFrontend.to("/");
        } catch (error) {
            console.log(error);
            $w("#errorMessage").text = error.message || "There was an error please try again";
            $w("#errorMessage").show();
            $w("#loader").hide();
            $w("#loginButton").enable();
        }

    }

    $w("#loginButton").onClick(loginMember);

});
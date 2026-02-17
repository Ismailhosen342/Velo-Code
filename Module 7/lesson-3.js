import { authentication, currentMember } from 'wix-members';

$w.onReady(function () {

    checkIfLoggedIn();

    authentication.onLogin(async (currentMember) => {
        console.log(currentMember);
        const member = await currentMember.getMember();
        $w("#loggedInAs").text = "Logged in as: " + member.loginEmail;
        $w("#loggedInAs").show();
    })

    authentication.onLogout(() => {
        $w("#loggedInAs").hide();
        console.log("Member is logged out");
    })

    function checkIfLoggedIn() {
        const isLoggedIn = authentication.loggedIn();
        if (isLoggedIn) {
            getMemberInformation();
        }

        return isLoggedIn;
    }

    async function registerNewMember() {
        const email = $w("#signupEmailInput").value;
        const password = $w("#signupPsswordInput").value;
        try {
            const registrationResult = await authentication.register(email, password);
            console.log(registrationResult)
        } catch (error) {
            console.log(error);
        }
    }

    async function loginMember() {
        const email = $w("#loginEmailInput").value;
        const password = $w("#loginPasswordInput").value;
        try {
            await authentication.login(email, password);
            console.log("Member logged in succesfully");
            //getMemberInformation();
        } catch (error) {
            console.log(error)
        }

    }

    async function getMemberInformation() {
        const member = await currentMember.getMember();
        $w("#loggedInAs").text = "Logged in as: " + member.loginEmail;
        $w("#loggedInAs").show();
        console.log(member);
    }

    $w("#signupButton").onClick(registerNewMember);
    $w("#loginButton").onClick(loginMember);
    $w("#logoutButton").onClick(()=>{
        authentication.logout();
    })
    $w("#membersOnlyButton").onClick(()=>{
        const isLoggedIn = checkIfLoggedIn();
        if(!isLoggedIn){
            authentication.promptLogin();
        }else{
            console.log("Yay we're in");
        }
    })

});
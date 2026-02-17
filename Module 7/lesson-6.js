import { triggeredEmails, contacts } from 'wix-crm';
import { currentMember } from 'wix-members';

$w.onReady(function () {

    async function emailMember() {
        const member = await currentMember.getMember();
        const memberId = member._id;

        try {
            await triggeredEmails.emailMember('myFirstTriggeredEmail', memberId, {
                variables: {
                    myVar: member.loginEmail,
                    myvar2: member.contactId
                }
            });
            console.log("Email Sent")
        } catch (error) {
            console.log(error);
        }

    }

    $w("#sendEmailButton").onClick(emailMember);


//EXAMPLE OF SENDING TRIGGERED EMAIL TO CONTACT
    async function emailContact() {
        let contactInfo = {

        }
        const contactResult = await contacts.appendOrCreateContact(contactInfo)
        const contactId = contactResult.contactId;

        try {
            await triggeredEmails.emailContact('myFirstTriggeredEmail', contactId, {
                variables: {
                    myVar: "example",
                    myvar2: "example",
                }
            });
            console.log("Email Sent")
        } catch (error) {
            console.log(error);
        }

    }

});
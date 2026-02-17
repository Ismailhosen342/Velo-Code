import { contacts } from 'wix-crm-frontend';
import { COUNTRY_CODES } from 'public/country-codes'

$w.onReady(function () {

    function setupCountryCodeDropdown() {
        $w("#countryCodeDropdown").options = COUNTRY_CODES.map((country) => ({
            label: country.code + " " + country.dial_code,
            value: country.code
        }))
    }

    setupCountryCodeDropdown();

    async function addContact() {
        const contactInfo = {
            name: {
                first: $w("#firstNameInput").value,
            },
            emails: [{
                email: $w("#emailInput").value,
            }, ],
            phones: [{
                countryCode: $w("#countryCodeDropdown").value,
                phone: $w("#phoneNumberInput").value,
            }]
        }

        const contactResult = await contacts.appendOrCreateContact(contactInfo);
        console.log(contactResult);
    }

    $w("#contactButton").onClick(addContact);

});
import wixData from 'wix-data';
import wixLocationFrontend from 'wix-location-frontend';
import {authentication} from 'wix-members';

$w.onReady(function () {

    let options = [{
            title: "",
            votes: []
        },
        {
            title: "",
            votes: []
        }
    ]

	const loggedIn = authentication.loggedIn();
	if(loggedIn){
		$w("#pollGroup").expand();
		$w("#loginPrompt").collapse();
	}

    $w("#optionsRepeater").onItemReady(($item, itemData, index) => {
        $item("#optionInput").value = itemData.title;
        $item("#optionInput").resetValidityIndication();
        $item("#removeOptionButton").onClick(() => {
            if (options.length === 2) return;

            options.splice(index, 1);
            populateRepeater();
        })
        $item("#optionInput").onChange(() => {
            options[index].title = $item("#optionInput").value;
        })

    })

    function populateRepeater() {
        $w("#optionsRepeater").data = options.map((option) => ({ ...option, _id: Math.floor(Math.random() * 10000000).toString() }))
    }

    populateRepeater();

    async function createPoll() {
        const toInsert = {
            question: $w("#questionInput").value,
            options,
        }

        const insertedItem = await wixData.insert("Polls", toInsert);
        console.log(insertedItem);
        wixLocationFrontend.to(insertedItem["link-polls-question"]);
    }

    $w("#addButton").onClick(() => {
        if (options.length === 6) return;

        const newOption = {
            title: "",
            votes: [],
        }

        options.push(newOption);
        populateRepeater();

    })

    $w("#createButton").onClick(createPoll);

});
import wixData from 'wix-data';

$w.onReady(function () {

    $w("#interestsRepeater").onItemReady(($item, itemData) => {
        $item("#interest").text = itemData.interest;
    })

    function populateInterestsRpeater() {
        const currentItem = $w("#dynamicDataset").getCurrentItem();
        const interests = currentItem.topics;
        $w("#interestsRepeater").data = interests.map((interest) => ({
            interest,
            _id: Math.floor(Math.random() * 1000000).toString()
        }))
		$w("#interestsRepeater").expand();
    }

    populateInterestsRpeater();

	$w("#pollsRepeater").onItemReady(($item, itemData)=>{
		$item("#pollQuestion").text = itemData.question;
		$item("#voteButton").link = itemData["link-polls-question"];
		$item("#voteButton").target = "_blank";

	})

    async function populatePollsRepeater() {
		const currentItem = $w("#dynamicDataset").getCurrentItem();
		const owner = currentItem._owner;

		const pollsQueryResult = await wixData.query("Polls").eq("_owner", owner).find();
		const pollsByMember = pollsQueryResult.items;
		$w("#pollsRepeater").data = pollsByMember;
		$w("#pollsRepeater").expand();
    }

	populatePollsRepeater();
});
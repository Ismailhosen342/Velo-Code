// Velo API Reference: https://www.wix.com/velo/reference/api-overview/introduction
import wixData from 'wix-data';
import wixLocationFrontend from 'wix-location-frontend';

$w.onReady(function () {

$w("#pollsRepeater").onItemReady(($item, itemData)=>{
	console.log(itemData);
	$item("#pollQuestion").text = itemData.question;
	$item("#voteButton").onClick(()=>{
		wixLocationFrontend.to(itemData["link-polls-question"])
	})
})

async function populatePollsRepeater() {
	const pollsQueryResult = await wixData.query("Polls").find();
	console.log(pollsQueryResult);
	$w("#pollsRepeater").data = pollsQueryResult.items;
	$w("#pollsRepeater").expand();
}

populatePollsRepeater();

});
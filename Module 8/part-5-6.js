import wixData from 'wix-data';
import { currentMember } from 'wix-members';
import wixLocationFrontend from 'wix-location-frontend';

$w.onReady(function () {
    let updatedItem;

    async function populatePollCreatorUsername() {
        await $w("#dynamicDataset").onReadyAsync();
        const currentItem = $w("#dynamicDataset").getCurrentItem();
        const owner = currentItem._owner;
        const profilesQueryResult = await wixData.query("Profiles").eq("_owner", owner).find();
        const profile = profilesQueryResult.items[0];
        const username = profile.username;
        $w("#creatorUsername").text = username;
        $w("#creatorUsername").onClick(() => {
            wixLocationFrontend.to(profile["link-profiles-username"])
        })
        $w("#creatorUsername").show();
    }

    async function populatePollOptions() {
        await $w("#dynamicDataset").onReadyAsync();
        const currentItem = $w("#dynamicDataset").getCurrentItem();
        updatedItem = currentItem;
        const pollOptions = currentItem.options;
        $w("#pollOptions").options = pollOptions.map((option) => ({
            label: option.title,
            value: option.title,
        }))
        $w("#pollOptions").show();
    }

    async function submitVote() {
        const member = await currentMember.getMember();
        if (!member) {
            $w("#errorMessage").text = "You must log in to vote";
            $w("#errorMessage").show();
            return;
        }

        const memberId = member._id;
        const selectedOptionIndex = $w("#pollOptions").selectedIndex;

        const currentItem = $w("#dynamicDataset").getCurrentItem();
        const currentItemId = currentItem._id;

        const freshItem = await wixData.get("Polls", currentItemId);

        const memberHasVoted = checkForMemberVote(freshItem.options, memberId);
        if (memberHasVoted) {
            $w("#errorMessage").text = "You have already voted";
            $w("#errorMessage").show();
            displayResults();
            return;
        }

        freshItem.options[selectedOptionIndex].votes.push(memberId);

        updatedItem = await wixData.update("Polls", freshItem);
        console.log(updatedItem);

        displayResults();
    }

    function checkForMemberVote(options, memberId) {
        let memberHasVoted = false;
        options.forEach((option) => {
            if (option.votes.includes(memberId)) {
                memberHasVoted = true;
            }
        })

        return memberHasVoted;
    }

    populatePollCreatorUsername();
    populatePollOptions();
    $w("#submitButton").onClick(submitVote);

    //RESULTS

    $w("#resultsRepeater").onItemReady(($item, itemData) => {
        $item("#resultTitle").text = itemData.title;
        $item("#voteCount").value = itemData.votes.length;
    })

    function displayResults() {
        $w("#voteCount").targetValue = aggregateVotes();
        $w("#totalVotes").text = aggregateVotes().toString();
        populateResultsRepeater();
        $w("#resultsSection").expand();
        $w("#resultsSection").scrollTo();
    }

    function populateResultsRepeater() {
        $w("#resultsRepeater").data = updatedItem.options.map((option) => ({
            ...option,
            _id: Math.floor(Math.random() * 1000000).toString()
        }));
    }

    function aggregateVotes() {
        let totalVotes = 0;
        updatedItem.options.forEach((option) => {
            totalVotes += option.votes.length;
        })

        return totalVotes;
    }

});
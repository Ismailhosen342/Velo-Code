//Dynamic Pages list page

import wixData from 'wix-data';
import wixLocationFrontend from 'wix-location-frontend';

$w.onReady(function () {
    let queryResult;
    let allItems = [];

    $w("#mockDataRepeater").onItemReady(($item, itemData, index) => {
        $item("#fullNameText").text = itemData.first_name + " " + itemData.last_name;
        $item("#genderText").text = itemData.gender;
        $item("#emailText").text = itemData.email;
        
        // $item("#viewPageButton").link = itemData["link-mock-data-dynamic-first_name"];
        // $item("#viewPageButton").target = "_blank";
        //-or-
        $item("#viewPageButton").onClick(() => {
            wixLocationFrontend.to(itemData["link-mock-data-dynamic-first_name"]);
        })
    })

    wixData.query("MockDataDynamic").limit(5).find()
        .then((result) => {
            queryResult = result;
            if (queryResult.hasNext()) {
                $w("#nextButton").enable();
            } else {
                $w("#nextButton").disable();
            }

            if (queryResult.hasPrev()) {
                $w("#previousButton").enable();
            } else {
                $w("#previousButton").disable();
            }

            const items = result.items;

            //allItems = ["apple", "orange"]
            //items = ["pear", "plum"]
            allItems = [...allItems, ...items] //

            //allItems = [["apple", "orange"], ["pear", "plum"]]
            console.log(items);
            $w("#mockDataRepeater").data = items;
        })
        .catch((error) => {
            console.log(error);
        })

    $w("#nextButton").onClick(() => {
        queryResult.next()
            .then((result) => {
                queryResult = result;
                if (queryResult.hasNext()) {
                    $w("#nextButton").enable();
                } else {
                    $w("#nextButton").disable();
                }

                if (queryResult.hasPrev()) {
                    $w("#previousButton").enable();
                } else {
                    $w("#previousButton").disable();
                }
                const items = result.items;
                $w("#mockDataRepeater").data = items;
            })
            .catch((error) => {
                console.log(error)
            })
    })

    $w("#previousButton").onClick(() => {
        queryResult.prev()
            .then((result) => {
                queryResult = result;
                if (queryResult.hasNext()) {
                    $w("#nextButton").enable();
                } else {
                    $w("#nextButton").disable();
                }

                if (queryResult.hasPrev()) {
                    $w("#previousButton").enable();
                } else {
                    $w("#previousButton").disable();
                }
                const items = result.items;
                $w("#mockDataRepeater").data = items;
            })
            .catch((error) => {
                console.log(error)
            })
    })

    $w("#loadMoreButton").onClick(() => {
        queryResult.next()
            .then((result) => {
                queryResult = result;
                allItems = [...allItems, ...result.items];
                $w("#mockDataRepeater").data = allItems;
            })

            .catch((error) => {
                console.log(error)
            })
    })

});


//Item page:


$w.onReady(function () {

$w("#dynamicDataset").onReady(()=>{
    const currentItem = $w("#dynamicDataset").getCurrentItem();
    console.log(currentItem);
    const fullName = currentItem.first_name + " " + currentItem.last_name;
    $w("#title").text = fullName;
})

});

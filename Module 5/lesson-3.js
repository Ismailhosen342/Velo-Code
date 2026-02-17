//Pagination

import wixData from 'wix-data';

$w.onReady(function () {
    let queryResult;
    let allItems = [];

    $w("#mockDataRepeater").onItemReady(($item, itemData, index) => {
        $item("#fullNameText").text = itemData.first_name + " " + itemData.last_name;
        $item("#genderText").text = itemData.gender;
        $item("#emailText").text = itemData.email;
    })

    wixData.query("MockData").limit(5).find()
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

//REFACTORED CODE (After funtion lesson): 
/*
$w.onReady(function () {
    let queryResult;
    let allItems = [];

    $w("#mockDataRepeater").onItemReady(($item, itemData, index) => {
        $item("#fullNameText").text = itemData.first_name + " " + itemData.last_name;
        $item("#genderText").text = itemData.gender;
        $item("#emailText").text = itemData.email;
    })

    function loadInitialData() {
        wixData.query("MockData").limit(5).find()
            .then((result) => {
                queryResult = result;
                showOrHideNextAndPrevButtons();
                handleQueryResult(result);
            })
            .catch((error) => {
                console.log(error);
            })
    }

    loadInitialData();

    $w("#nextButton").onClick(() => {
        queryResult.next()
            .then((result) => {
                handlePaginationResult(result);
            })
            .catch((error) => {
                console.log(error)
            })
    })

    $w("#previousButton").onClick(() => {
        queryResult.prev()
            .then((result) => {
                handlePaginationResult(result);
            })
            .catch((error) => {
                console.log(error)
            })
    })

    $w("#loadMoreButton").onClick(() => {
        queryResult.next()
            .then((result) => {
                handleQueryResult(result);
            })

            .catch((error) => {
                console.log(error)
            })
    })

    function showOrHideNextAndPrevButtons() {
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
    }

    function handlePaginationResult(result) {
        queryResult = result;
        showOrHideNextAndPrevButtons();
        const items = result.items;
        $w("#mockDataRepeater").data = items;
    }

    function handleQueryResult(result) {
        queryResult = result;
        allItems = [...allItems, ...result.items];
        $w("#mockDataRepeater").data = allItems;
    }

});
*/
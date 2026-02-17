//Project - To Do List

//REQUIREMENTS
/*
1. User can create multiple lists (hint: dynamic pages)
2. User can add items to a list (hint: insertReference)
3. User can mark items as completed
4. User can remove items from a list
*/

//BONUS
/*
- User can add a due date to items
- User can change the order of items in a list 
- User can move items between lists
*/
import wixData from 'wix-data';

$w.onReady(function () {

    function createNewList() {
        const newListItem = {
            title: $w("#newListTitleInput").value,
        }
        wixData.insert("Lists", newListItem)
            .then((result) => {
                console.log(result);
                populateListsRepeater();
                $w("#newListTitleInput").value = "";
            })
            .catch((error) => {
                console.log(error);
                $w("#errorMessage").text = error.toString();
                $w("#errorMessage").show();
            })
    }

    $w("#listsRepeater").onItemReady(($item, itemData)=>{
        $item("#listTitle").text = itemData.title;
        $item("#viewListButton").link = itemData["link-lists-title"];
    })

    function populateListsRepeater() {
        wixData.query("Lists").find()
            .then((result) => {
                console.log(result);
                const lists = result.items;
                $w("#listsRepeater").data = lists;
                $w("#listsRepeater").expand();
            })
            .catch((error) => {
                console.log(error);
            })
    }

    populateListsRepeater();

    $w("#createListButton").onClick(createNewList);

});


//Individual List Page


import wixData from 'wix-data';

$w.onReady(function () {

    function createNewItem() {
        const newItem = {
            title: $w("#newItemInput").value,
            completed: false,
        }
        wixData.insert("Items", newItem)
            .then((result) => {
                console.log(result)
                $w("#dynamicDataset").onReady(() => {
                    const listItem = $w("#dynamicDataset").getCurrentItem();
                    const listId = listItem._id;
                    const itemId = result._id;
                    wixData.insertReference("Lists", "items", listId, itemId)
                        .then(() => {
                            console.log("Inserted!")
                            populateItemsRepeater();
                            $w("#newItemInput").value = "";
                        })
                        .catch((error) => {
                            console.log(error)
                        })
                })
            })
            .catch((error) => {
                console.log(error);
            })
    }

    $w("#itemsRepeater").onItemReady(($item, itemData) => {
        $item("#itemTitle").text = itemData.title;
        $item("#completedCheckbox").checked = itemData.completed;
        if ($item("#completedCheckbox").checked) {
            $item("#itemTitle").html = "<s>" + itemData.title + "</s>";
        }
        $item("#completedCheckbox").onChange(() => {
            if ($item("#completedCheckbox").checked === true) {
                markAsCompleted(itemData._id)
            }
        })
        $item("#removeButton").onClick(() => {
            removeItemFromList(itemData._id);
        })
    })

    function markAsCompleted(itemId) {
        wixData.get("Items", itemId)
            .then((result) => {
                const itemToUpdate = result;
                itemToUpdate.completed = true;
                wixData.update("Items", itemToUpdate)
                    .then((result) => {
                        console.log(result);
                        $w("#itemsRepeater").forItems([itemId], ($item, itemData) => {
                            $item("#completedCheckbox").checked = true;
                            $item("#itemTitle").html = "<s>" + itemData.title + "</s>";
                        })
                    })
                    .catch((error) => {
                        console.log(error);
                        $w("#itemsRepeater").forItems([itemId], ($item, itemData) => {
                            $item("#completedCheckbox").checked = false;
                        })
                    })
            })
            .catch((error) => {
                console.log(error);
            })
    }

    function removeItemFromList(itemId) {
        $w("#dynamicDataset").onReady(() => {
            const listItem = $w("#dynamicDataset").getCurrentItem();
            const listId = listItem._id;
            wixData.removeReference("Lists", "items", listId, itemId)
                .then(() => {
                    console.log("Item removed")
                    populateItemsRepeater();
                })
                .catch((error) => {
                    console.log(error);
                })
        })
    }

    function populateItemsRepeater() {
        $w("#dynamicDataset").onReady(() => {
            const listItem = $w("#dynamicDataset").getCurrentItem();
            const listId = listItem._id;
            wixData.queryReferenced("Lists", listId, "items")
                .then((result) => {
                    const items = result.items;
                    $w("#itemsRepeater").data = items;
                    $w("#itemsRepeater").expand();
                })
                .catch((error) => {
                    console.log(error);
                })
        })
    }

    populateItemsRepeater();

    $w("#addItemButton").onClick(createNewItem);

});S
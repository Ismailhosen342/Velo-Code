//Wix Data API - https://www.wix.com/velo/reference/wix-data/introduction

//CREATE
//.insert()
//.save()
//*.bulkInsert()

//READ
//.get()
//.query()

//UPDATE
//.update()
//.save()
//*.bulkSave()
//*.bulkUpdate()

//DELETE
//.remove()
//.truncate()
//*.bulkRemove()

import wixData from 'wix-data';

$w.onReady(function () {
    //Insert
    const itemToInsert = {
        text: "My first item",
        number: 23,
        boolean: true
    }

    wixData.insert("MyFirstCollection", itemToInsert)
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error);
        })

    //Get
    const itemToGetId = "51010e1b-6801-4d65-ace9-564ea1e356d4"; //Replace with your item ID

    wixData.get("MyFirstCollection", itemToGetId)
        .then((result) => {
            console.log(result);
            const text = result.text;
            console.log(text);
        })
        .catch((error) => {
            console.log(error);
        })

    //Update

    const itemToUpdateId = "51010e1b-6801-4d65-ace9-564ea1e356d4"; //Replace with your item ID

    //First we get the item
    wixData.get("MyFirstCollection", itemToUpdateId)
        .then((result) => {
            const itemToUpdate = result;
            //Then we make the changes to the item object
            itemToUpdate.text = "Another attempt at update";

            //Then we run the update operation
            wixData.update("MyFirstCollection", itemToUpdate)
                .then((result) => {
                    console.log(result);
                })
                .catch((error) => {
                    console.log(error)
                })

        })
        .catch((error) => {
            console.log(error);
        })

    //Save - Updates with ID, Inserts with no ID

    const itemToSave = {
        _id: "59af808a-2168-4047-b6c9-4efde7b588fa", // Replace with your ID
        text: "My second item saved",
        boolean: false
    }

    wixData.save("MyFirstCollection", itemToSave)
        .then((result) => {
            console.log(result)
        })
        .catch((error) => {
            console.log(error)
        })

    //Remove & Truncate
    const itemToRemoveId = "59af808a-2168-4047-b6c9-4efde7b588fa"; //Replace with your item ID

    wixData.remove("MyFirstCollection", itemToRemoveId)
        .then((result) => {
            console.log(result);
        })
        .catch((error) => {
            console.log(error);
        })

    wixData.truncate("MyFirstCollection")
        .then(() => {
            console.log("Collection was erased");
        })
        .catch((error) => {
            console.log(error)
        })

});
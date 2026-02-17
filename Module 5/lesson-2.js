//Repeaters

import wixData from 'wix-data';

$w.onReady(function () {

    //data
    //onItemReady()
    //forEachItem()

    $w("#mockDataRepeater").onItemReady(($item, itemData, index) => {
        $item("#fullNameText").text = itemData.first_name + " " + itemData.last_name;
        $item("#genderText").text = itemData.gender;
        $item("#emailText").text = itemData.email;
    })

    // wixData.query("MockData").find()
    //     .then((result) => {
    //         const items = result.items;
    //         console.log(items);
    //         $w("#mockDataRepeater").data = items;
    //         //Array 
    //         //_id, string
    //     })
    //     .catch((error) => {
    //         console.log(error);
    //     })

    const data1 = [{
            "first_name": "Alfred",
            "email": "aslotqe@shutterfly.com",
            "_id": "951",
            "_owner": "71ec452d-be21-4f81-9a42-b85ad4a0353f",
            "_createdDate": "Mon Aug 21 2023 08:55:39 GMT-0400 (Eastern Daylight Time)",
            "_updatedDate": "Mon Aug 21 2023 09:16:49 GMT-0400 (Eastern Daylight Time)",
            "age": 15,
            "last_name": "Slot",
            "ip_address": "23.186.128.244",
            "gender": "Male"
        },
        {
            "first_name": "Shayna",
            "email": "slurcockqf@cnbc.com",
            "_id": "952",
            "_owner": "71ec452d-be21-4f81-9a42-b85ad4a0353f",
            "_createdDate": "Mon Aug 21 2023 08:55:39 GMT-0400 (Eastern Daylight Time)",
            "_updatedDate": "Mon Aug 21 2023 09:16:51 GMT-0400 (Eastern Daylight Time)",
            "age": 46,
            "last_name": "Lurcock",
            "ip_address": "134.29.17.190",
            "gender": "Female"
        },
        {
            "first_name": "Worthy",
            "email": "wshadboltqg@weather.com",
            "_id": "953",
            "_owner": "71ec452d-be21-4f81-9a42-b85ad4a0353f",
            "_createdDate": "Mon Aug 21 2023 08:55:39 GMT-0400 (Eastern Daylight Time)",
            "_updatedDate": "Mon Aug 21 2023 09:16:53 GMT-0400 (Eastern Daylight Time)",
            "age": 13,
            "last_name": "Shadbolt",
            "ip_address": "78.125.160.81",
            "gender": "Male"
        }
    ]

    const data2 = [{
            "first_name": "Alfred",
            "email": "newemail@shutterfly.com",
            "_id": "951",
            "_owner": "71ec452d-be21-4f81-9a42-b85ad4a0353f",
            "_createdDate": "Mon Aug 21 2023 08:55:39 GMT-0400 (Eastern Daylight Time)",
            "_updatedDate": "Mon Aug 21 2023 09:16:49 GMT-0400 (Eastern Daylight Time)",
            "age": 15,
            "last_name": "Slot",
            "ip_address": "23.186.128.244",
            "gender": "Male"
        },
        {
            "first_name": "Shayna",
            "email": "slurcockqf@cnbc.com",
            "_id": "952",
            "_owner": "71ec452d-be21-4f81-9a42-b85ad4a0353f",
            "_createdDate": "Mon Aug 21 2023 08:55:39 GMT-0400 (Eastern Daylight Time)",
            "_updatedDate": "Mon Aug 21 2023 09:16:51 GMT-0400 (Eastern Daylight Time)",
            "age": 46,
            "last_name": "Lurcock",
            "ip_address": "134.29.17.190",
            "gender": "New Gender"
        },
        {
            "first_name": "New Name",
            "email": "wshadboltqg@weather.com",
            "_id": "953",
            "_owner": "71ec452d-be21-4f81-9a42-b85ad4a0353f",
            "_createdDate": "Mon Aug 21 2023 08:55:39 GMT-0400 (Eastern Daylight Time)",
            "_updatedDate": "Mon Aug 21 2023 09:16:53 GMT-0400 (Eastern Daylight Time)",
            "age": 13,
            "last_name": "Shadbolt",
            "ip_address": "78.125.160.81",
            "gender": "Male"
        }
    ]

    $w("#mockDataRepeater").data = data1;
    //...
    $w("#mockDataRepeater").data = data2;

    $w("#mockDataRepeater").forEachItem(($item, itemData, index) => {
        $item("#fullNameText").text = itemData.first_name + " " + itemData.last_name;
        $item("#genderText").text = itemData.gender;
        $item("#emailText").text = itemData.email;
    })

    $w("#updateRepeaterButton").onClick(() => {
        $w("#mockDataRepeater").forEachItem(($item, itemData, index) => {
            $item("#fullNameText").text = itemData.first_name + " " + itemData.last_name;
            $item("#genderText").text = itemData.gender;
            $item("#emailText").text = itemData.email;
        })
    })

});


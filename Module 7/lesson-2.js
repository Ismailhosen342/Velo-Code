//JavaScript Promises
/*
 .then()
 async await 
*/
import wixData from 'wix-data';

$w.onReady(function () {

    wixData.query("MockData").find()
        .then((result) => {
            console.log(result.items);
        })
        .catch((error) => {
            console.log(error)
        })

    async function queryMockData() {
        try {
            const result = await wixData.query("MockData").find();
            const result2 = await wixData.query("MockData2").contains("_id", result.items[0]._id).find();
            console.log(result.items);
            //addtional code
        } catch (error) {
            console.log(error);
        }

    }

    queryMockData();

});
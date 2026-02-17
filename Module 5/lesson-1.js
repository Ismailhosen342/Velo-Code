//Wix Data Query

/*
.eq() .ne()
.contains()
.startsWith() .endsWith()
.ge() >= .le() <= .gt() > .lt() <
.isNotEmpty() .isEmpty();
*/

//.and() .or() .not()

import wixData from 'wix-data';

$w.onReady(function () {

    const genderQuery = wixData.query("MockData").eq("gender", "Male");
    const firstNameQuery = wixData.query("MockData").contains("first_name", "bob");

    genderQuery.and(firstNameQuery).find()
        .then((result) => {
            console.log("first results", result.items)

            const hasNext = result.hasNext();
            console.log(hasNext);

            if (hasNext) {
                result.next()
                    .then((result) => {
                        console.log("next page results", result.items)
                    })
                    .catch((error) => {
                        console.log(error);
                    })
            } else {
                console.log("no more pages")
            }

        })
        .catch((error) => {
            console.log(error)
        })

});


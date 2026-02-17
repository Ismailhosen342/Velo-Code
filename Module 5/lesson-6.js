//PROJECT - Student Registry
/*
1. Repeater displaying students data
2. Pagination
3. Search bar
4. Dropdown filter
5. Sort (https://www.wix.com/velo/reference/wix-data/wixdataquery/ascending)
*/
import wixData from 'wix-data';
import wixLocationFrontend from 'wix-location-frontend';

$w.onReady(function () {
    let search;
    let filter;
    let sort;
    let queryResult;
    let students;

    $w("#studentRegistryRepeater").onItemReady(($item, itemData) => {
        $item("#studentName").text = itemData.firstName + " " + itemData.lastName;
        $item("#studentEmail").text = itemData.email;
        $item("#studentGender").text = itemData.gender;
        $item("#studentGrade").text = itemData.grade.toString() + "th grade";
        $item("#studentAverage").text = "Yearly average: " + itemData.average.toString();
        $item("#studentPicture").src = itemData.picture;
    })

    function checkForQueryParams() {
        const queryParams = wixLocationFrontend.query;
        if(queryParams.search){
            $w("#searchInput").value = queryParams.search;
            setSearch();
        }
    }

    checkForQueryParams();

    function loadStudentRegistry() {
        search = null;
        filter = null;
        sort = null;
        aggregateAndRunQueries();
    }

    function clear() {
        $w("#searchInput").value = "";
        $w("#genderFilterDropdown").value = null;
        $w("#averageSortRadioGroup").value = null;
        $w("#lastNameSortRadioGroup").value = null;
        loadStudentRegistry();
        wixLocationFrontend.queryParams.remove(["search"])
    }

    function loadMore() {
        queryResult.next()
            .then((result) => {
                queryResult = result;
                const additionalStudents = result.items;
                students = [...students, ...additionalStudents];
                $w("#studentRegistryRepeater").data = students;
            })
            .catch((error) => {
                console.log(error);
            })
    }

    function setSearch() {
        const searchInput = $w("#searchInput").value;
        const firstNameQuery = wixData.query("Students").contains("firstName", searchInput)
        const lastNameQuery = wixData.query("Students").contains("lastName", searchInput)
        const emailQuery = wixData.query("Students").contains("email", searchInput)

        search = firstNameQuery.or(lastNameQuery).or(emailQuery)

        aggregateAndRunQueries();

        wixLocationFrontend.queryParams.add({search: searchInput})
    }

    function setFilter() {
        const genderFilter = $w("#genderFilterDropdown").value;
        filter = wixData.query("Students").eq("gender", genderFilter)

        aggregateAndRunQueries();
    }

    function setSortByAverage() {
        const sortBy = $w("#averageSortRadioGroup").value;
        if (sortBy === "Highest to lowest") {
            sort = wixData.query("Students").descending("average")
        } else {
            sort = wixData.query("Students").ascending("average")
        }

        aggregateAndRunQueries();

    }

    function setSortByLastName() {
        const sortBy = $w("#lastNameSortRadioGroup").value;
        if (sortBy === "Z-A") {
            sort = wixData.query("Students").descending("lastName")
        } else {
            sort = wixData.query("Students").ascending("lastName")
        }

        aggregateAndRunQueries();
    }

    function aggregateAndRunQueries() {
        let query = wixData.query("Students")
        if (sort) {
            query = sort;
        }
        if (search) {
            query = query.and(search)
        }
        if (filter) {
            query = query.and(filter)
        }

        query.find()
            .then((result) => {
                queryResult = result;
                students = result.items;
                $w("#studentRegistryRepeater").data = students;
            })
            .catch((error) => {
                console.log(error)
            })

    }

    loadStudentRegistry();
    $w("#loadMoreButton").onClick(loadMore)
    $w("#searchButton").onClick(setSearch);
    $w("#genderFilterDropdown").onChange(setFilter);
    $w("#averageSortRadioGroup").onChange(setSortByAverage);
    $w("#lastNameSortRadioGroup").onChange(setSortByLastName);
    $w("#clearButton").onClick(clear);

});

//STAGE 1 CODE:
/*

import wixData from 'wix-data';

$w.onReady(function () {
    let queryResult;
    let students;

    $w("#studentRegistryRepeater").onItemReady(($item, itemData) => {
        $item("#studentName").text = itemData.firstName + " " + itemData.lastName;
        $item("#studentEmail").text = itemData.email;
        $item("#studentGender").text = itemData.gender;
        $item("#studentGrade").text = itemData.grade.toString() + "th grade";
        $item("#studentAverage").text = "Yearly average: " + itemData.average.toString();
        $item("#studentPicture").src = itemData.picture;
    })

    function loadStudentRegistry() {
        wixData.query("Students").find()
            .then((result) => {
                queryResult = result;
                students = result.items;
                $w("#studentRegistryRepeater").data = students;
            })
            .catch((error) => {
                console.log(error);
            })
    }

    function loadMore() {
        queryResult.next()
            .then((result) => {
                queryResult = result;
                const additionalStudents = result.items;
                students = [...students, ...additionalStudents];
                $w("#studentRegistryRepeater").data = students;
            })
            .catch((error) => {
                console.log(error);
            })
    }

    function search() {
        const searchInput = $w("#searchInput").value;
        const firstNameQuery = wixData.query("Students").contains("firstName", searchInput)
        const lastNameQuery = wixData.query("Students").contains("lastName", searchInput)
        const emailQuery = wixData.query("Students").contains("email", searchInput)

        firstNameQuery.or(lastNameQuery).or(emailQuery).find()
            .then((result) => {
                queryResult = result;
                students = result.items;
                $w("#studentRegistryRepeater").data = students;
            })
            .catch((error) => {
                console.log(error)
            })
    }

    function filter() {
        const genderFilter = $w("#genderFilterDropdown").value;
        wixData.query("Students").eq("gender", genderFilter).find()
            .then((result) => {
                queryResult = result;
                students = result.items;
                $w("#studentRegistryRepeater").data = students;
            })
            .catch((error) => {
                console.log(error)
            })
    }

    function sortByAverage() {
        let query;
        const sortBy = $w("#averageSortRadioGroup").value;
        if (sortBy === "Highest to lowest") {
            query = wixData.query("Students").descending("average")
        } else {
            query = wixData.query("Students").ascending("average")
        }

        query.find()
            .then((result) => {
                queryResult = result;
                students = result.items;
                $w("#studentRegistryRepeater").data = students;
            })
            .catch((error) => {
                console.log(error)
            })

    }

    function sortByLastName() {
        let query;
        const sortBy = $w("#lastNameSortRadioGroup").value;
        if (sortBy === "Z-A") {
            query = wixData.query("Students").descending("lastName")
        } else {
            query = wixData.query("Students").ascending("lastName")
        }

        query.find()
            .then((result) => {
                queryResult = result;
                students = result.items;
                $w("#studentRegistryRepeater").data = students;
            })
            .catch((error) => {
                console.log(error)
            })
    }

    loadStudentRegistry();
    $w("#loadMoreButton").onClick(loadMore)
    $w("#searchButton").onClick(search);
    $w("#genderFilterDropdown").onChange(filter);
    $w("#averageSortRadioGroup").onChange(sortByAverage);
    $w("#lastNameSortRadioGroup").onChange(sortByLastName);
    $w("#clearButton").onClick(loadStudentRegistry);

});
*/
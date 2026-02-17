// Wix Location
import wixLocationFrontend from 'wix-location-frontend';

$w.onReady(function () {

    const baseUrl = wixLocationFrontend.baseUrl;
    console.log(baseUrl);
    const path = wixLocationFrontend.path;
    console.log(path);
    const firstPath = wixLocationFrontend.path[0];

    const params = wixLocationFrontend.query;
    console.log(params);
    const test1 = params.test1
    console.log(test1);

    $w("#internalNavigationButton").onClick(() => {
        wixLocationFrontend.to("/project-student-registry");
    })

    $w("#externalNavigationButton").onClick(() => {
        wixLocationFrontend.to("https://www.wikipedia.com");
    })

});
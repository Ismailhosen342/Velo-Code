$w.onReady(function () {

    //get/read a text value;
    const myText = $w("#myText").text;
    console.log(myText);

    //assign a new text value
    const myNewText = "This is my new text";
    $w("#myText").text = myNewText;

    //get/read an image source
    const myImageSource = $w("#myImage").src;
    console.log(myImageSource);

    //assign a new image source
    const myNewImageSource = "https://sillyamerica.com/blog/wp-content/uploads/2019/08/pinkie-the-pink-elephant-deforest-wisconsin-003.jpg";
    $w("#myImage").src = myNewImageSource;

});
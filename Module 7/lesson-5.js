
//JavaScript Loops
/*
1. For loop
2. While loop
3. forEach
*/

$w.onReady(function () {

    //FOR LOOP EXAMPLE

    let myArray = [];

    for (let i = 0; i < 10; i++) {
        console.log(i);
        myArray.push(i);
    }

    console.log(myArray);

    //WHILE LOOP EXAMPLE

    let i = 0;

    while (i < 10) {
        console.log(i)
        myArray.push(i);
        i++
    }

    console.log(myArray);

    //MORE ADVANCED USE OF A WHILE LOOP
    const randomNumber = Math.floor(Math.random() * 10) + 1;
    let attempts = 3;
    let guess;
    let isCorrect = false;

    console.log("Welcome to the guessing game!");
    console.log("You have 3 attempts to guess the number between 1 and 10.");

    while (attempts > 0 && !isCorrect) {
        guess = Math.floor(Math.random() * 10) + 1;
        console.log("Guess ", guess)
        if (guess === randomNumber) {
            console.log("Congratulations! You guessed the correct number:", randomNumber);
            isCorrect = true; //Comment out for infinate loop
        } else {
            attempts--; //Comment out for infinate loop
            if (attempts === 0) {
                console.log("Sorry, you've run out of attempts. The correct number was:", randomNumber);
            } else {
                console.log(`Wrong guess! You have ${attempts} attempts left.`);
            }
        }
    }

    //EXAMPLE OF FOR EACH
    const fruits = ["apple", "pear", "orange"];

    fruits.forEach((item) => {
        console.log(item);
    })

});
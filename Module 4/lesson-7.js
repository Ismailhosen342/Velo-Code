//Javascript Conditions

$w.onReady(function () {

    const number1 = 2;
    const number2 = 1;
    const sum = 4;

    //if statments 
    if ((number1 + number2 < sum) && (number1 - number2 < sum)) { // number1 + number2 < sum AND number1 - number2 < sum
        console.log("This is true");
    }

    if ((number1 + number2 < sum)) {
        console.log("This is smaller");
    } else if (number1 + number2 > sum) {
        console.log("This is bigger")
    } else {
        console.log("This is equal")
    }

    //switch
    let color = "gray"

    switch (color) {
    case "green":
        console.log("the color is green");
        break;

    case "blue":
        console.log("the color is blue");
        break;

    case "purple":
        console.log("the color is purple");
        break;

    default:
        console.log("the color is unkown");
        break;
    }

});

/*
!=: Not equal to (loose inequality, type coercion)
!==: Not equal to (strict inequality, no type coercion)
>: Greater than
<: Less than
>=: Greater than or equal to
<=: Less than or equal to

&&: Logical AND
||: Logical OR
!: Logical NOT
*/



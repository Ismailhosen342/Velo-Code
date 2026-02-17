//FUNCTIONS
/*
    1. Function Declaration
    2. Function Expression
    3. Arrow Functions
    *When to declare a function
    4. Function Parameters and Arguments
    5. Return Statement
*/
$w.onReady(function () {

    myfunctionName();

    //Functions declared like this can run before or after decleration
    function myfunctionName() {
        console.log("Hello");
        console.log("World");
    }

    //Assigning the function to a variable
    const myFunctionExpression = function () {
        console.log("Expression");
        console.log("Function");
    }

    const myArrowFunction = () => {
        console.log("Arrow");
        console.log("Function");
    }

    //Arrow functions are commonly used in events and API methods - for example:
    /*
    $w("#myElememnt").onClick(  ()=>{} //arrow function );
    wixData.query("myCollection").find()
    .then( //this is an arrow function ()=>{

    })
     */

    //Function with parameters 
    function add(number1, number2) {
        const sum = number1 + number2;
        return sum;
        console.log("this will not run");
    }

    const randomVariable = add(3, 4); //using the value returned from a function
    console.log(randomVariable);

});
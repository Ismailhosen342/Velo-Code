$w.onReady(function () {
    //arrays can contain items of any data type
    const fruits = ["apple", "banana", "orange", "grape"];
    const numbers = [1, 5, 8, 23];
    const mix = ["apple", 2, 5, "orange", true]

    //use square brackets to select an item at a certain index
    const apple = fruits[0]; //"apple"

    //values can also be assigned to items with the index
    fruits[2] = "kiwi";

    //add an item to the end of an array
    fruits.push("kiwi");

    //remove an item from the end of an array
    fruits.pop();

    console.log(fruits);

    //get the number of items in an array 
    const listLength = fruits.length;

    console.log(listLength);

    //Objects

    const person = {
        firstName: "John",
        lastName: "Doe",
        age: 30,
        hobbies: ["reading", "swimming"],
        address: {
            street: "123 Main St",
            city: "Anytown",
            country: "USA"
        }
    };

    //select a property with dot notation or square brackets
    const firstName1 = person.firstName;
    const firstName2 = person["firstName"];
    console.log(firstName1);

    //assign a new value to a property
    person.hobby = "Swimming";
    person["hobby"] = "Swimming";

    console.log(person);

    //arrays and objects can work together to create complex data structures
    const items = [{
            name: "Bob",
            car: "Ford",
        },
        {
            name: "John",
            car: "Toyota",
        }
    ]

    //selecting a property of an array item
    const bobsCar = items[0].car; // "Ford";

});
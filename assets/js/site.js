// write cool JS here!!
const myInfo = 'en variabel';
const myBooks = ["The Catcher in the Rye",
    "To Kill a Mockingbird",
    "1984",
    "Pride and Prejudice",
    "The Great Gatsby",
    "The Hobbit",
    "Harry Potter and the Sorcerer's Stone",
    "The Lord of the Rings",
    "The Da Vinci Code",
    "The Hunger Games"]

console.clear();
    
    console.time("default");
    console.group("konsol opgave");
    console.log("jeg er en almindelig konsol log");
    console.log("jeg er en konsol info: " + myInfo);
    console.warn("jeg er en advarsel!")
    console.error("jeg er en fejl!!!")
    console.groupEnd()
    console.table(myBooks)


console.timeEnd("default");

setTimeout(myFunction, 3000);

function myFunction() {
    console.log("3 sekunder er gået!");
}



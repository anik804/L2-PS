let people = [
    { name: "John", age: 30 },
    { name: "Jane", age: 25 },
    { name: "Bob", age: 40 }
];

function updateAge(peopleArray, nameToFind, newAge) {
    const person = peopleArray.find(p => p.name === nameToFind);
    if (person) {
        person.age = newAge;
    }
}

console.log("Before update:", JSON.stringify(people));
updateAge(people, "Jane", 26);
console.log("After update:", people);

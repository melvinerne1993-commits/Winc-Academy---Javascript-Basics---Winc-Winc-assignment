'use strict';

const mockData = require('./mockData.js').data;
const prompt = require('prompt-sync')();

// Your code here
// console.log(mockData)

let userProfile = [{}];
// First name
while (true) {
    const input = prompt("What is your first name?");
    if (!input || (!isNaN(input))) {
        console.log("Please enter a valid name.");
        continue;
    }
    userProfile[0].first_name = input;
    break;

}

// Last name
while (true) {
    const input = prompt("What is your last name?");
    if (!input || (!isNaN(input))) {
        console.log("Please enter a valid name.");
        continue;
    }
    userProfile[0].last_name = input;
    break;

}

// Age
while (true) {
    const input = Number(prompt("How old are you?"));
    if (!input || (isNaN(input)) || input < 18) {
        console.log("Please enter a valid age.");
        continue;
    }
    userProfile[0].age = input;
    break;

}

// Gender
while (true) {
    const input = prompt("What's your gender? Choose: M/F/X");
    if (input !== "M" && input !== "F" && input !== "X") {
        console.log("Please enter M, F, or X.");
        continue;
    }
    userProfile[0].gender = input;
    break;
}

// Gender preference
while (true) {
    const input = prompt("What's your gender Preference? Choose: M/F/X");
    if (input !== "M" && input !== "F" && input !== "X") {
        console.log("Please enter M, F, or X.");
        continue;
    }
    userProfile[0].gender_preference = input;
    break;
}

// Location
while (true) {
    const input = prompt("What area do you live in? Choose: City or Rural");
    if (input !== "city" && input !== "rural") {
        console.log("Please enter city or rural.");
        continue;
    }
    userProfile[0].location = input;
    break;
}

// Min age
while (true) {
    const input = Number(prompt("What's the minimum age you'd want to date?"));
    if (!input || isNaN(input) || input < 18) {
        console.log("Please enter a valid age.");
        continue;
    }
    userProfile[0].min_age_interest = input;
    break;

}

// Max age
while (true) {
    const input = Number(prompt("What's the maximum age you'd want to date?"));
    if (!input || isNaN(input) || input <= userProfile[0].min_age_interest) {
        console.log("Please enter a valid age.");
        continue;
    }
    userProfile[0].max_age_interest = input;
    break;

}
// const userProfile = [{
//     "first_name": "Melvin", "last_name": "Erné", "age": 33, "gender": "M", "gender_preference": "F", "location": "city", "min_age_interest": 25, "max_age_interest": 35
// }]
console.log(userProfile)


let matchCount = 0;
for (let i = 0; i < mockData.length; i++) {
    let potentialMatch = mockData[i];
    let user = userProfile[0]

    const ageMatch = potentialMatch.age >= user.min_age_interest && potentialMatch.age <= user.max_age_interest;
    const genderMatch = user.gender_preference === "X" || potentialMatch.gender === user.gender_preference;
    const locationMatch = potentialMatch.location === user.location;

    const theirAgeMatch = user.age >= potentialMatch.min_age_interest && user.age <= potentialMatch.max_age_interest;
    const theirGenderMatch = potentialMatch.gender_preference === "X" || user.gender === potentialMatch.gender_preference;

    if (locationMatch && ageMatch && genderMatch && theirAgeMatch && theirGenderMatch) {
    matchCount++;
    console.log("Potential match: " + potentialMatch.first_name + " " + potentialMatch.last_name + ", " + "Age: " + potentialMatch.age + ", " + "Location: " + potentialMatch.location)
} 
}
console.log("Number of matches: " + matchCount)

// AI Tools
// I've used Claude to help me in the thought process of how to use the while and for loops. I specifically ask not to write the code for me, but to guide me in the right direction.

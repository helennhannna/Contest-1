//Q1

const fs = require('fs');
const content = fs.readFileSync('users.json', 'utf-8');
const users = JSON.parse(content);
const emails = users.map(user => user.email);
for (const email of emails) {
    console.log(email);
}




//Q2 
/*
const fs = require('fs');
const content = fs.readFileSync('marks.json', 'utf-8');
const marks = JSON.parse(content);
*/



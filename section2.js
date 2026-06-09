//Q1
/*
const users=
[
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
]
let sumA = 0;
let sumB = 0;
for (let i = 0; i < users.length; i++) {
    if (users[i].user == "A") {
        sumA += users[i].amount;
    }
    else if (users[i].user == "B") {
        sumB += users[i].amount;
    }
}
console.log("A:", sumA);
console.log("B:", sumB);
*/




//Q2
/*
const users=
[
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
]

const userMap = {};
for (const user of users) {
    userMap[user.id] = user.name;
}
console.log(userMap);
*/




//Q3 
/*
const obj = { a: 0, b: null, c: "hello", d: undefined, e: 5 };
for (let key in obj) {
    if (!obj[key]) {
        delete obj[key];
    }   
}
console.log(obj);   
*/




//Q4
/*
roles={ admin:["read","write"], user:["read"], staff: ["write"]}
checkRole="user",action="write"

if (roles[checkRole] && roles[checkRole].includes(action)) {
    console.log("true");
} else {
    console.log("false");
}
*/




//Q5
/*
const arr=
[
  { id: 1, category: "electronics", price: 100 },
  { id: 2, category: "clothes", price: 50 },
  { id: 3, category: "electronics", price: 200 }
]

const rev = {};       
for (const order of arr) {
    if (!rev[order.category]) {
        rev[order.category] = 0;
    }               
    rev[order.category] += order.price;
}
console.log(rev);

*/


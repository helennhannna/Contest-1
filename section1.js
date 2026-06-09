//Q1
/*
let arr=[[1,2,3,4],[5,6,7,8],[10,4,2,1],[1],[-10,8]];

let a=[];
for (let i=0; i<arr.length; i++){
    let sum=0;
    for( let j=0; j<arr[i].length; j++){
        sum+=arr[i][j];
    }
     a.push(sum);
    }
for (let i=0; i<a.length; i++){
    if (a[i]<0){
        a[i]=0;
    }
    }
console.log(a);
*/

//Q2
/*
let arr=[10,25,8,99,67];
let max=arr[0];
let a=0;
for (let i=0; i<arr.length; i++){
    if (arr[i]>max){
        max=arr[i];
        a=i;   
    }       
}
arr.splice(a, 1);
let maxx=arr[0];
for (let i=0; i<arr.length; i++){
    if (arr[i]>maxx){
        maxx=arr[i];   
    }       
}
console.log(maxx);
*/
console.log("Hello World");
function greet(name,callback){
    console.log("Hello " + name);
    callback();
}
function sayGoodbye(){
    console.log("Goodbye!");
}
greet("Dev", sayGoodbye); 
// const myPromise=new Promise((resolve,reject)=>{
//     let success=true;
//     if(success){

//     }
// })
const myPromise=new Promise((resolve,reject)=>{
    resolve("Data received successfully");
});
myPromise.then((result)=>{
    console.log(result);
});
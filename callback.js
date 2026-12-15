// function greet(name,callback) {
//     console.log('Hello ', name)

//     callback();
// }

// function welcomeMessage() {
//     console.log('Welcome to Javascript')
// }

// greet('Alice',welcomeMessage);



// function greet(name,callback) {
//     console.log('Hello ', name)

//     callback();
// };

// const  welcomeMessage = () => {
//     console.log('Using Arrow Function')
//      console.log('Welcome to Javascript')
// };


// greet('Alice',welcomeMessage);

// callback hell

// function getData(id, callback) {
//     setTimeout(() => {
//         console.log('Data', id);

//         if(callback) {
//             callback();
//         } 
//     }, 2000)
// }

// //getData(5)

// getData (1, () => {
//     getData(2, () => {
//         getData (3, () => {
//             getData (4);

//                                     })  
//                                 })  
//                             })  

                            
// getData (1)
// .then(() => getData(2))  
// .then(() => getData(3))
// .then(() =>getData(4)
//     )

function getData(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data", id);
            resolve();
        }, 1000);
    });
}

// promise chaining 
getData(1)
    .then(() => getData(2))
    .then(() => getData(3))
    .then(() => getData(4))
   
 
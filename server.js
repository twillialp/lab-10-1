const greet = require('./my-module');
const myMath = require('./my-math');

console.log('Hello Node!')
console.log(greet('John'));

console.log(myMath.add(1, 2));
console.log(myMath.subtract(1, 2));


const express = require('express');
const app = express();
const PORT = 4000;

app.get('/', (req, res) => {
    console.log(request.url);
    response.send('Hello World!');
}); 

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
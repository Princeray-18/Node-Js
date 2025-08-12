const prince =require('express');
const app = prince();  

//routes
app.get('/', (req, res) => {
    res.send('Hello babe!');
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
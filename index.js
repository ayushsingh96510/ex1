let express = require('express');
let app = express();
// Middleware to parse JSON bodies
app.use(express.json());

// middleware- login, authentication, validation

// create middleware functions
const loginMiddleware = (req, res, next) => {
    console.log('Login middleware executed');
    next();
};
// loading middleware
app.use(loginMiddleware);

const authMiddleware = (req, res, next) => {
    console.log('Authentication middleware executed');
    next();
};
app.use(authMiddleware);

const validationMiddleware = (req, res, next) => {
    console.log('Validation middleware executed');
    next();
};
app.use(validationMiddleware);


app.get('/', (req, res) => {
    console.log("home page api called");
    res.send({status:1,message:'Home Page API'});
}); 

app.get('/about', (req, res) => {
    res.send({status:1,message:'About Page API'});
});

app.get('/contact', (req, res) => {
    res.sendFile(__dirname + '/ContactPage.html');
});

app.post('/contact', (req, res) => {
    console.log(req.body);
    res.send({status:1,message:'Contact API'});
});

app.post('/login', (req, res) => {
    console.log(req.body);
    res.send({status:1,message:'Login API'});
});

app.get('/content', (req, res) => {
    console.log(req.body);
    res.send({status:1,message:'Content Page API'});
});


// app.post('/login', (req, res) => {
//     const { username, password } = req.body;
//     // Simple validation (in real applications, validate against a database)
//     if (username === 'admin' && password === 'password') {
//         res.send({status:1,message:'Login successful'});
//     } else {
//         res.status(401).send({status:0,message:'Invalid credentials'});
//     }

// Only call listen once!
app.listen(8000, () => {
    console.log('Server running at http://localhost:8000/');
});

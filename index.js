const express = require('express');
const path = require('path');
const staticRoute = require('./Routes/static router');
const urlRoute = require('./Routes/routes');
const connectToMongo = require('./Connection');
const urls = require('./Models/urls');
const { restrict, authorize } = require('./Middlewares/auth');
const cookieParser = require('cookie-parser');
const {loginRouter}=require('./Routes/loginroute')
console.log(authorize);
const app = express();
connectToMongo();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

// Apply restrict middleware to all routes
app.use(restrict);

// Set up routes
app.use('/', staticRoute); // Static routes (home page, signup, etc.)
app.use('/url',  authorize(['Normal']), urlRoute);

app.use('/',loginRouter);

// Set view engine and views path
app.set("view engine", 'ejs');
app.set('views', path.resolve('./Views'));

// Handle URL redirection
app.get('/url/:id', async (req, res) => {
    try {
        const shortId = req.params.id;
        const entry = await urls.findOneAndUpdate({ shortId }, {
            $push: {
                visitHistory: {
                    timeStamp: Date.now(),
                }
            }
        });

        if (!entry) {
            return res.status(404).send('URL not found');
        }

        res.redirect(entry.redirectUrl); // Make sure 'redirectUrl' matches the field name in your model
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
});

// Start the server
app.listen(4001, () => {
    console.log("Connected to port 4001");
});

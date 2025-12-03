const shortid = require('shortid'); // Importing the shortid module
const urls = require('../Models/urls');

async function GetClicks(req, res) {
    try {
        const id = req.params.id;
        const url = await urls.findOne({ shortId: id });

        if (!url) {
            return res.status(404).json({ message: 'URL not found' });
        }

        return res.json({
            TotalClicks: url.visitHistory.length
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server Error' });
    }
}

async function generateNewUrl(req, res) {
    try {
        // Generate a new short ID using the shortid module
        const newShortId = shortid.generate();
        const body = req.body;

        if (!body.url) {
            return res.status(400).json({ error: "URL required" });
        }

        await urls.create({
            shortId: newShortId, // Use the new variable here
            RedirectUrl: body.url,
            visitHistory: [],
            createdBy:req.user._id          
        });

        res.render('home', { id: newShortId }); // Render the home template with the short ID
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server Error' });
    }
}

module.exports = {
    generateNewUrl,
    GetClicks,
   
};

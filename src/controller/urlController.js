
const { nanoid } = require("nanoid");

const URL = require("../model/url.js");

async function createShortUrl(req, res) {
    const body = req.body;

    if (!body.url) {
        return res.status(400).json({
            message: "Bad request"
        });
    }

    const shortId = nanoid(7);

    await URL.create({
        shortId: shortId,
        redirectURL: body.url
    });

    return res.status(201).json({
        shortId: shortId,
        shortUrl: `http://localhost:3000/${shortId}`
    });
}

async function redirectUrl(req,res){
      console.log("GET route called!");

    const shortId = req.params.shortId ;
    const url = await URL.findOne({ shortId: shortId });
    if(!url){
        return res.status(404).json({
            message : "not found"
        })
    }
   url.clicks++
   await url.save();
   return res.redirect(url.redirectURL) ;
}

module.exports = { createShortUrl,redirectUrl };

const express = require('express')

const router = express.Router();

const {
    createShortUrl,redirectUrl
} = require('../controller/urlController')
// create end point 


router.post("/", createShortUrl);
router.get("/:shortId", redirectUrl);
module.exports = router;
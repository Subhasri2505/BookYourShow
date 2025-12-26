const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Theaters route working');
});

module.exports = router;

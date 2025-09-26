require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const dns = require("dns");

// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());

app.use('/public', express.static(`${process.cwd()}/public`));
app.use(express.urlencoded())


app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
app.get('/api/hello', function(req, res) {
  res.json({ greeting: 'hello API' });
});

const shortened = [];



app.route("/api/shorturl/:id?")
  .get(function(req,res){
    const url = shortened.find(entry => entry.id === parseInt(req.params.id))
    if(!url){
      res.json({"error": "No URL for that id"})
    }
    res.redirect(url.url);
  })
  .post(function(req,res){
    const url = new URL(req.body.url)
    dns.lookup(url.hostname, (err, address, family) => {
      if (err){
        res.json({
          "error": "invalid url"
        })
        return;
      }
      const id = shortened.length
      shortened.push({
        id: id,
        url: req.body.url
      })
      res.json({
        "original_url": req.body.url,
        "short_url": id
      })
    })
  })



app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});

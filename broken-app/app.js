const express = require('express');
const axios = require('axios');
const ExpressError = require('./expressError')
const app = express();

app.use(express.json());

app.post('/', async function(req, res, next) {
  try {
    const results = req.body.developers.map(devId => axios.get(`https://api.github.com/users/${devId}`));

    const responses = await Promise.all(results);
    const output = responses.map(response => ({name: response.data.name, bio: response.data.bio}));
    return res.json(output);
  } catch(err) {
    next(err);
  }
});

// 404 handler
app.use(function(req, res, next) {
  const notFoundError = new ExpressError("Not Found", 404);
  return next(notFoundError);
});

// generic error handler
app.use(function(err, req, res, next) {
  // the default status is 500 Internal Server Error
  let status = err.status || 500;
  let message = err.message;

  // set the status and alert the user
  return res.status(status).json({
    error: {message, status}
  });
});

app.listen(3000, () => {console.log('Server started on port 3000.')});

var fs = require('fs');

/* GET travel view */
const travel = (req, res) => {
  const trips = JSON.parse(
    fs.readFileSync('./data/trips.json', 'utf8')
  );

  res.render('travel', {
    title: 'Travel',
    trips: trips
  });
};

module.exports = {
  travel
};

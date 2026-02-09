var fs = require('fs');

const index = (req, res) => {
  const trips = JSON.parse(
    fs.readFileSync('./data/trips.json', 'utf8')
  );

  res.render('index', {
    title: 'Travlr Getaways',
    trips: trips
  });
};

module.exports = {
  index
};

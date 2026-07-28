// Owner Controller 
// This controller handles the logic for the owner routes


exports.getDashboard = (req, res) => {
  res.render('pages/owner/dashboard', {
    pageTitle: 'Panel del Dueño | Peace Om Love'
  });
};
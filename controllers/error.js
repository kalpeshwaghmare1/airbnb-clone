exports.pageNotFound = (req, res, next) => {
  res.status(404).render("404", {
    pageTitle: "Page Not Found",
    currentPage: "404",
    isLoggedIn: req.isLoggedIn,
    user: req.user,
  });
};

exports.get500 = (err, req, res, next) => {
  console.error(err); // Log the error for debugging
  res.status(500).render("500", {
    pageTitle: "Error",
    currentPage: "500",
    isLoggedIn: req.isLoggedIn, // Ensure locals are passed
    user: req.user,
    error: process.env.NODE_ENV === 'development' ? err : null // Only show error details in dev
  });
};

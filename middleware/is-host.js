module.exports = (req, res, next) => {
    if (req.user.userType !== 'host') {
        return res.redirect('/');
    }
    next();
};

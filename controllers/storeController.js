const Home = require("../models/home");
const User = require("../models/user");
const AppError = require("../utils/appError");

exports.getIndex = async (req, res, next) => {
  const { location } = req.query;
  const filter = location ? { location: { $regex: location, $options: "i" } } : {};

  try {
    const registeredHomes = await Home.find(filter);
    res.render("store/index", {
      registeredHomes: registeredHomes,
      pageTitle: location ? `Homes in ${location}` : "airbnb Home",
      currentPage: "index",
    });
  } catch (err) {
    next(new AppError(err, 500));
  }
};

exports.getHomes = async (req, res, next) => {
  const { location } = req.query;
  const filter = location ? { location: { $regex: location, $options: "i" } } : {};

  try {
    const registeredHomes = await Home.find(filter);
    res.render("store/home-list", {
      registeredHomes: registeredHomes,
      pageTitle: location ? `Homes in ${location}` : "Homes List",
      currentPage: "Home",
    });
  } catch (err) {
    next(new AppError(err, 500));
  }
};

exports.getBookings = (req, res, next) => {
  res.render("store/bookings", {
    pageTitle: "My Bookings",
    currentPage: "bookings",
  });
};

exports.getFavouriteList = async (req, res, next) => {
  const userId = req.user._id;
  try {
    const user = await User.findById(userId).populate("favouriteHomes");
    const favouriteHomes = (user && user.favouriteHomes) || [];
    res.render("store/favourite-list", {
      favouriteHomes: favouriteHomes,
      pageTitle: "My Favourites",
      currentPage: "favourites",
    });
  } catch (err) {
    next(new AppError(err, 500));
  }
};

exports.postAddToFavourite = async (req, res, next) => {
  const homeId = req.body.id;
  const userId = req.user._id;
  try {
    await User.findByIdAndUpdate(userId, {
      $addToSet: { favouriteHomes: homeId }
    });
    res.redirect("/favourites");
  } catch (err) {
    next(new AppError(err, 500));
  }
};

exports.postRemoveFromFavourite = async (req, res, next) => {
  const homeId = req.params.homeId;
  const userId = req.user._id;
  try {
    await User.findByIdAndUpdate(userId, {
      $pull: { favouriteHomes: homeId }
    });
    res.redirect("/favourites");
  } catch (err) {
    next(new AppError(err, 500));
  }
};

exports.getHomeDetails = async (req, res, next) => {
  const homeId = req.params.homeId;
  try {
    const home = await Home.findById(homeId);
    if (!home) {
      return next(new AppError("Home not found", 404));
    }
    res.render("store/home-detail", {
      home: home,
      pageTitle: "Home Detail",
      currentPage: "Home",
    });
  } catch (err) {
    next(new AppError(err, 500));
  }
};

const Booking = require("../models/booking");

exports.postBook = async (req, res, next) => {
  const { homeId, checkIn, checkOut, guests } = req.body;
  const userId = req.user._id;

  try {
    const start = checkIn ? new Date(checkIn) : new Date();
    const end = checkOut ? new Date(checkOut) : new Date(Date.now() + 86400000);

    // Overlap Check
    const existingBooking = await Booking.findOne({
      home: homeId,
      $or: [
        { checkIn: { $lt: end }, checkOut: { $gt: start } }
      ]
    });

    if (existingBooking) {
      console.log("Double booking prevented!");
      // ideally render with error message, for now redirect
      return res.redirect("/homes/" + homeId + "?error=overlap");
    }

    const booking = new Booking({
      user: userId,
      home: homeId,
      checkIn: start,
      checkOut: end,
      guests: guests || 1
    });
    await booking.save();
    console.log("Booking created!");
    res.redirect("/bookings");
  } catch (err) {
    next(new AppError(err, 500));
  }
};

exports.getBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate("home");
    res.render("store/bookings", {
      bookings: bookings,
      pageTitle: "My Bookings",
      currentPage: "bookings",
    });
  } catch (err) {
    next(new AppError(err, 500));
  }
};

exports.postRemoveBooking = async (req, res, next) => {
  const bookingId = req.params.bookingId;
  try {
    await Booking.findByIdAndDelete(bookingId);
    res.redirect("/bookings");
  } catch (err) {
    next(new AppError(err, 500));
  }
};

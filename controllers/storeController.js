const Home = require("../models/home");
const User = require("../models/user");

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
    console.log(err);
    res.redirect("/");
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
    console.log(err);
    res.redirect("/");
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
    console.log(err);
    res.redirect("/");
  }
};

exports.postAddToFavourite = async (req, res, next) => {
  const homeId = req.body.id;
  const userId = req.user._id;
  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.redirect("/login");
    }
    user.favouriteHomes = user.favouriteHomes || [];
    const already = user.favouriteHomes.some(
      (id) => id && id.toString() === homeId
    );
    if (!already) {
      user.favouriteHomes.push(homeId);
      await user.save();
    }
    res.redirect("/favourites");
  } catch (err) {
    console.log(err);
    res.redirect("/favourites");
  }
};

exports.postRemoveFromFavourite = async (req, res, next) => {
  const homeId = req.params.homeId;
  const userId = req.user._id;
  try {
    const user = await User.findById(userId);
    if (user) {
      user.favouriteHomes = user.favouriteHomes || [];
      const exists = user.favouriteHomes.some(
        (id) => id && id.toString() === homeId
      );
      if (exists) {
        user.favouriteHomes = user.favouriteHomes.filter(
          (fav) => fav.toString() !== homeId
        );
        await user.save();
      }
    }
    res.redirect("/favourites");
  } catch (err) {
    console.log(err);
    res.redirect("/favourites");
  }
};

exports.getHomeDetails = async (req, res, next) => {
  const homeId = req.params.homeId;
  try {
    const home = await Home.findById(homeId);
    if (!home) {
      console.log("Home not found");
      return res.redirect("/homes");
    }
    res.render("store/home-detail", {
      home: home,
      pageTitle: "Home Detail",
      currentPage: "Home",
    });
  } catch (err) {
    console.log(err);
    res.redirect("/homes");
  }
};

const Booking = require("../models/booking");

exports.postBook = async (req, res, next) => {
  const { homeId, checkIn, checkOut, guests } = req.body;
  const userId = req.user._id;

  try {
    const booking = new Booking({
      user: userId,
      home: homeId,
      checkIn: checkIn ? new Date(checkIn) : new Date(),
      checkOut: checkOut ? new Date(checkOut) : new Date(Date.now() + 86400000),
      guests: guests || 1
    });
    await booking.save();
    console.log("Booking created!");
    res.redirect("/bookings");
  } catch (err) {
    console.log(err);
    res.redirect("/");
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
    console.log(err);
    res.redirect("/");
  }
};

exports.postRemoveBooking = async (req, res, next) => {
  const bookingId = req.params.bookingId;
  try {
    await Booking.findByIdAndDelete(bookingId);
    res.redirect("/bookings");
  } catch (err) {
    console.log(err);
    res.redirect("/bookings");
  }
};

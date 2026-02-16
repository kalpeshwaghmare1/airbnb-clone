// External Module
const express = require("express");
const storeRouter = express.Router();

// Local Module
const storeController = require("../controllers/storeController");
const isAuth = require("../middleware/is-auth");

storeRouter.get("/", storeController.getIndex);
storeRouter.get("/homes", storeController.getHomes);

// Protected Routes
storeRouter.get("/bookings", isAuth, storeController.getBookings);
storeRouter.get("/favourites", isAuth, storeController.getFavouriteList);
storeRouter.post("/favourites", isAuth, storeController.postAddToFavourite);
storeRouter.post("/favourites/delete/:homeId", isAuth, storeController.postRemoveFromFavourite);

storeRouter.post("/bookings", isAuth, storeController.postBook);
storeRouter.post("/bookings/remove/:bookingId", isAuth, storeController.postRemoveBooking);

storeRouter.get("/homes/:homeId", storeController.getHomeDetails);

module.exports = storeRouter;
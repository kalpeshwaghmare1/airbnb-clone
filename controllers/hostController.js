const Home = require("../models/home");
const fs = require("fs");
const User = require("../models/user");
const jwt = require("jsonwebtoken");

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    pageTitle: "Add Home to airbnb",
    currentPage: "addHome",
    editing: false,
  });
};

exports.getEditHome = async (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";

  try {
    const home = await Home.findById(homeId);
    if (!home) {
      console.log("Home not found for editing.");
      return res.redirect("/host/host-home-list");
    }

    res.render("host/edit-home", {
      home: home,
      pageTitle: "Edit your Home",
      currentPage: "host-homes",
      editing: editing,
    });
  } catch (err) {
    console.log("Error finding home:", err);
    res.redirect("/host/host-home-list");
  }
};

exports.getHostHomes = async (req, res, next) => {
  try {
    const registeredHomes = await Home.find();
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",
      currentPage: "host-homes",
    });
  } catch (err) {
    console.log("Error fetching homes:", err);
    res.redirect("/");
  }
};

exports.postAddHome = async (req, res, next) => {
  const { houseName, price, location, rating, description } = req.body;
  const parsedPrice = parseFloat(price);
  const parsedRating = parseFloat(rating);

  if (isNaN(parsedPrice) || isNaN(parsedRating)) {
    return res.status(400).send("Invalid price or rating");
  }

  if (!req.file) {
    return res.status(400).send("No file uploaded.");
  }

  const photo = req.file.path;

  try {
    const home = new Home({
      houseName,
      price: parsedPrice,
      location,
      rating: parsedRating,
      photo,
      description,
    });
    await home.save();
    console.log("Home Added Successfully");
    res.redirect("/host/host-home-list");
  } catch (err) {
    console.log("Error adding home:", err);
    res.status(500).send("Error adding home");
  }
};

exports.postEditHome = async (req, res, next) => {
  console.log("DEBUG: postEditHome reached with body:", req.body);
  const { id, houseName, price, location, rating, description } = req.body;
  const parsedPrice = parseFloat(price);
  const parsedRating = parseFloat(rating);

  if (isNaN(parsedPrice) || isNaN(parsedRating)) {
    console.log("Invalid price or rating");
    // Ideally we should re-render the form with errors, but for now redirecting to avoid crash
    return res.redirect("/host/host-home-list?error=invalid_input");
  }

  try {
    const home = await Home.findById(id);
    if (!home) {
      console.log("Home not found for update");
      return res.redirect("/host/host-home-list?error=not_found");
    }

    home.houseName = houseName;
    home.price = parsedPrice;
    home.location = location;
    home.rating = parsedRating;
    home.description = description;

    if (req.file) {
      // Delete the old photo file
      if (home.photo && typeof home.photo === "string") {
        fs.unlink(home.photo, (err) => {
          if (err) {
            console.log("Error deleting old photo: ", err);
          }
        });
      }
      home.photo = req.file.path;
    }

    await home.save();
    console.log("Home Updated Successfully");
    res.redirect("/host/host-home-list");
  } catch (err) {
    console.log("Error updating home:", err);
    res.redirect("/host/host-home-list?error=update_failed");
  }
};

exports.postDeleteHome = async (req, res, next) => {
  const homeId = req.params.homeId;
  try {
    const home = await Home.findByIdAndDelete(homeId);
    if (home && home.photo) {
      fs.unlink(home.photo, (err) => {
        if (err) console.log(err);
      })
    }
    res.redirect("/host/host-home-list");
  } catch (err) {
    console.log("Error deleting home:", err);
    res.redirect("/host/host-home-list");
  }
};

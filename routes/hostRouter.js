// External Module
const express = require("express");
const hostRouter = express.Router();

// Local Module
const hostController = require("../controllers/hostController");
const isAuth = require("../middleware/is-auth");
const isHost = require("../middleware/is-host");

// Apply protection to all host routes
hostRouter.use(isAuth);

hostRouter.get("/add-home", isHost, hostController.getAddHome);
hostRouter.post("/add-home", isHost, hostController.postAddHome);
hostRouter.get("/host-home-list", isHost, hostController.getHostHomes);
hostRouter.get("/edit-home/:homeId", isHost, hostController.getEditHome);
hostRouter.post("/edit-home", isHost, hostController.postEditHome);
hostRouter.post("/delete-home/:homeId", isHost, hostController.postDeleteHome);

module.exports = hostRouter;
// Core Configuration
const dotenv = require("dotenv");
dotenv.config();

// Critical ENV Check
if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error("CRITICAL ERROR: Missing MONGO_URI or JWT_SECRET environment variables.");
  process.exit(1);
}

const path = require("path");
const fs = require("fs");

// External Module
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const compression = require("compression");
const rateLimit = require("express-rate-limit");

// Local Module
const storeRouter = require("./routes/storeRouter");
const hostRouter = require("./routes/hostRouter");
const authRouter = require("./routes/authRouter");
const rootDir = require("./utils/pathUtil");
const errorController = require("./controllers/error");
const multerMiddleware = require("./middleware/file-upload");
const User = require("./models/user");
// Note: We might need User model to populate req.user fully if needed, 
// but for now JWT payload is efficient.


const app = express();

// Security Headers
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https://placehold.co"],
    },
  })
);

// Compression
app.use(compression());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Limit each IP to 1000 requests per windowMs (Higher for demo/portfolio)
  message: "Too many requests from this IP, please try again after 15 minutes"
});
app.use(limiter);

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(multerMiddleware.single("photo"));



app.use(express.static(path.join(rootDir, "public")));
app.use("/uploads", express.static(path.join(rootDir, "uploads")));
// app.use("/host/uploads", ...) - These seem redundant if paths are absolute or relative to root, 
// but keeping consistency with original logic if needed. 
// Actually, /uploads resource usage is usually absolute path in HTML.
// Original app had multiple static mounts for uploads which is weird but harmless.
app.use("/host/uploads", express.static(path.join(rootDir, "uploads")));
app.use("/homes/uploads", express.static(path.join(rootDir, "uploads")));

// Global Middleware to make user info available to views
app.use(async (req, res, next) => {
  // Check for JWT token to set local variables for Views
  const token = req.cookies.token;
  req.isLoggedIn = false;
  req.user = null;

  if (token) {
    try {
      const jwt = require('jsonwebtoken');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.isLoggedIn = true;
      req.user = decoded;
      // Optionally fetch full user if needed for favourites etc.
      // Since controllers use `req.session.user` for populating favourites, 
      // we might want to fetch the fresh user here if performance allows, 
      // OR update controllers to fetch when needed.
      // For now, let's attach the decoded user.
    } catch (err) {
      // Token invalid, ignore
      res.clearCookie('token');
    }
  }

  // Make variables available to all views
  res.locals.isLoggedIn = req.isLoggedIn;
  res.locals.user = req.user;

  // Flash/Error handling (Simple replacement for session flash)
  // We can use query params or a cookie for temporary messages if needed.
  // For this refactor, we'll initialize errors array.
  res.locals.errors = [];

  next();
});

app.use(storeRouter);
app.use("/host", hostRouter); // hostRouter will use is-auth middleware internally
app.use(authRouter);

app.use(errorController.pageNotFound);

// Global Error Handler
app.use(errorController.get500);

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB via Mongoose");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Failed to connect to MongoDB via Mongoose", err);
  });

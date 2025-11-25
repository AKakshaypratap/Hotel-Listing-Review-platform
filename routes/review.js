const express = require("express");
const router = express.Router({mergeParams: true}); // :id remains in app.js so to pass the params in child route use this
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");


// post route for reviews
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview))

// delete route for reviews 
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview))

module.exports = router;
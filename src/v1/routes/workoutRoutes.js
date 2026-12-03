const express = require("express");
const apicache = require("apicache");
const workoutController = require("../../controllers/workoutController");
const recordController = require("../../controllers/recordController");
// const authenticate = require("../../middlewares/authenticate");
// const authorize = require("../../middlewares/authorize");

const router = express.Router();

const cache = apicache.options({ statusCodes: { include: [200] } }).middleware;

const clearCache = (req, res, next) => {
  res.on("finish", () => {
    if (res.statusCode < 400) apicache.clear();
  });
  next();
};

router.get("/", cache("2 minutes"), workoutController.getAllWorkouts);
router.get("/:workoutId", workoutController.getOneWorkout);
router.get("/:workoutId/records", recordController.getRecordForWorkout);
router.post("/", clearCache, workoutController.createNewWorkout);
router.patch("/:workoutId", clearCache, workoutController.updateOneWorkout);
router.delete("/:workoutId", clearCache, workoutController.deleteOneWorkout);

module.exports = router;

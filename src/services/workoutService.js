const { randomUUID } = require("crypto");
const Workout = require("../database/Workout");

const now = () => new Date().toLocaleString("en-US", { timeZone: "UTC" });

const getAllWorkouts = (filterParams) => Workout.getAllWorkouts(filterParams);

const getOneWorkout = (workoutId) => Workout.getOneWorkout(workoutId);

const createNewWorkout = (newWorkout) => {
  const timestamp = now();
  return Workout.createNewWorkout({
    ...newWorkout,
    id: randomUUID(),
    createdAt: timestamp,
    updatedAt: timestamp,
  });
};

const updateOneWorkout = (workoutId, changes) => Workout.updateOneWorkout(workoutId, changes);

const deleteOneWorkout = (workoutId) => Workout.deleteOneWorkout(workoutId);

module.exports = {
  getAllWorkouts,
  getOneWorkout,
  createNewWorkout,
  updateOneWorkout,
  deleteOneWorkout,
};

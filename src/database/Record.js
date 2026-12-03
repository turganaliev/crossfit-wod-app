const { getDb } = require("./mongo");

const hideMongoId = { projection: { _id: 0 } };

const getRecordForWorkout = async (workoutId) => {
  const workout = await getDb().collection("workouts").findOne({ id: workoutId });
  if (!workout) {
    throw { status: 404, message: `Can't find workout with the id '${workoutId}'` };
  }
  return getDb().collection("records").find({ workout: workoutId }, hideMongoId).toArray();
};

module.exports = { getRecordForWorkout };

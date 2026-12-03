const { getDb } = require("./mongo");

const workouts = () => getDb().collection("workouts");
const hideMongoId = { projection: { _id: 0 } };

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const contains = (str) => ({ $regex: escapeRegex(str), $options: "i" });

const notFound = (workoutId) => ({
  status: 404,
  message: `Can't find workout with the id '${workoutId}'`,
});

const now = () => new Date().toLocaleString("en-US", { timeZone: "UTC" });

const getAllWorkouts = (filterParams = {}) => {
  const query = {};
  if (filterParams.mode) query.mode = contains(filterParams.mode);
  if (filterParams.equipment) query.equipment = contains(filterParams.equipment);
  return workouts().find(query, hideMongoId).toArray();
};

const getOneWorkout = async (workoutId) => {
  const workout = await workouts().findOne({ id: workoutId }, hideMongoId);
  if (!workout) throw notFound(workoutId);
  return workout;
};

const createNewWorkout = async (newWorkout) => {
  const exists = await workouts().findOne({ name: newWorkout.name });
  if (exists) {
    throw { status: 400, message: `Workout with the name '${newWorkout.name}' already exists` };
  }
  await workouts().insertOne({ ...newWorkout });
  return newWorkout;
};

const updateOneWorkout = async (workoutId, changes) => {
  const { id, _id, createdAt, ...safeChanges } = changes;

  if (safeChanges.name) {
    const taken = await workouts().findOne({ name: safeChanges.name, id: { $ne: workoutId } });
    if (taken) {
      throw { status: 400, message: `Workout with the name '${safeChanges.name}' already exists` };
    }
  }

  const updated = await workouts().findOneAndUpdate(
    { id: workoutId },
    { $set: { ...safeChanges, updatedAt: now() } },
    { returnDocument: "after", ...hideMongoId }
  );
  if (!updated) throw notFound(workoutId);
  return updated;
};

const deleteOneWorkout = async (workoutId) => {
  const { deletedCount } = await workouts().deleteOne({ id: workoutId });
  if (deletedCount === 0) throw notFound(workoutId);
};

module.exports = {
  getAllWorkouts,
  getOneWorkout,
  createNewWorkout,
  updateOneWorkout,
  deleteOneWorkout,
};

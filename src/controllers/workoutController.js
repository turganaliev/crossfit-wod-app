const workoutService = require("../services/workoutService");

const sendError = (res, error) =>
  res
    .status(error?.status || 500)
    .send({ status: "FAILED", data: { error: error?.message || error } });

const getAllWorkouts = async (req, res) => {
  const { mode, equipment } = req.query;
  try {
    const allWorkouts = await workoutService.getAllWorkouts({ mode, equipment });
    res.send({ status: "OK", data: allWorkouts });
  } catch (error) {
    sendError(res, error);
  }
};

const getOneWorkout = async (req, res) => {
  const { workoutId } = req.params;
  try {
    const workout = await workoutService.getOneWorkout(workoutId);
    res.send({ status: "OK", data: workout });
  } catch (error) {
    sendError(res, error);
  }
};

const createNewWorkout = async (req, res) => {
  const { body } = req;
  if (!body?.name || !body.mode || !body.equipment || !body.exercises || !body.trainerTips) {
    return res.status(400).send({
      status: "FAILED",
      data: {
        error:
          "One of the following keys is missing or is empty in request body: 'name', 'mode', 'equipment', 'exercises', 'trainerTips'",
      },
    });
  }
  const newWorkout = {
    name: body.name,
    mode: body.mode,
    equipment: body.equipment,
    exercises: body.exercises,
    trainerTips: body.trainerTips,
  };
  try {
    const createdWorkout = await workoutService.createNewWorkout(newWorkout);
    res.status(201).send({ status: "OK", data: createdWorkout });
  } catch (error) {
    sendError(res, error);
  }
};

const updateOneWorkout = async (req, res) => {
  const { body, params: { workoutId } } = req;
  if (!body || Object.keys(body).length === 0) {
    return res.status(400).send({ status: "FAILED", data: { error: "Request body is empty" } });
  }
  try {
    const updatedWorkout = await workoutService.updateOneWorkout(workoutId, body);
    res.send({ status: "OK", data: updatedWorkout });
  } catch (error) {
    sendError(res, error);
  }
};

const deleteOneWorkout = async (req, res) => {
  const { workoutId } = req.params;
  try {
    await workoutService.deleteOneWorkout(workoutId);
    res.sendStatus(204);
  } catch (error) {
    sendError(res, error);
  }
};

module.exports = {
  getAllWorkouts,
  getOneWorkout,
  createNewWorkout,
  updateOneWorkout,
  deleteOneWorkout,
};

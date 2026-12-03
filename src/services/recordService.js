const Record = require("../database/Record");

const getRecordForWorkout = (workoutId) => Record.getRecordForWorkout(workoutId);

module.exports = { getRecordForWorkout };

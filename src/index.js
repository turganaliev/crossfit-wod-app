require("dotenv").config({ quiet: true });
const express = require("express");
const { connectDB } = require("./database/mongo");
const v1WorkoutRouter = require("./v1/routes/workoutRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/v1/workouts", v1WorkoutRouter);

connectDB()
	.then(() => {
	  app.listen(PORT, () => console.log(`API is listening on port ${PORT}`));	
	})
	.catch((err) => {
	  console.error("Failed to connect to MongoDB:", err.message);
	  process.exit(1);
	});

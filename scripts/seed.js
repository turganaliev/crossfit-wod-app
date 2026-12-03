require("dotenv").config({ quiet: true });
const { connectDB, getDb, client } = require("../src/database/mongo");
const data = require("../src/database/db.json");

(async () => {
  try {
    await connectDB();
    const db = getDb();

    for (const name of ["workouts", "records", "members"]) {
      await db.collection(name).deleteMany({});
      if (data[name]?.length) await db.collection(name).insertMany(data[name]);
      console.log(`${name}: ${data[name]?.length ?? 0} inserted`);
    }

    await db.collection("workouts").createIndex({ id: 1 }, { unique: true });
    await db.collection("workouts").createIndex({ name: 1 }, { unique: true });
    await db.collection("records").createIndex({ workout: 1 });

    console.log("Seed complete");
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
})();

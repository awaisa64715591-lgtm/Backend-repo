const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");

// ROUTES
const productRoutes = require("./src/routes/ProductRoutes");
const authRoutes = require("./src/routes/authRoutes");
const userRoutes = require("./src/routes/userRoutes");

const app = express();


// MIDDLEWARE
app.use(express.json());
app.use(cors());


// ROUTES
app.use("/api/users", userRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);



// CONNECT MONGODB
async function start() {

  try {

    await mongoose.connect(
      "mongodb://awaisa64715591_db_user:root@ac-wxazixm-shard-00-00.xan6bih.mongodb.net:27017,ac-wxazixm-shard-00-01.xan6bih.mongodb.net:27017,ac-wxazixm-shard-00-02.xan6bih.mongodb.net:27017/?ssl=true&replicaSet=atlas-vdi0t5-shard-0&authSource=admin&appName=Cluster0"
    );

    console.log("MongoDB connected");


    app.listen(5000, () => {

      console.log("Server running on port 5000");

    });

  } catch (err) {

    console.log(err);

  }

}


// START SERVER
start();
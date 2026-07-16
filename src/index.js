import express from "express";
import { env } from "./config/env.config.js";
import { db } from "./db/mysql/mysql.connection.js";
import { registerUser } from "./modules/auth/auth.service.js";
import { authRouter } from "./modules/auth/auth.router.js";
import { errorHandler } from "./common/middleware/error-handler.js";

const app = express();

// const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).send({
    sucess: true,
    status: "Server is running....",
  });
});

app.use("/api/auth", authRouter);

app.use(errorHandler);

async function startServer() {
  try {
    await db.query("SELECT 1");

    console.log("Database connection successful.");

    // const user = await registerUser({
    //     name: "Test name",
    //     email: "Test email",
    //     password: "passcode123"
    // }) 

    // console.log(user);
    

    app.listen(env.port, () => {
      console.log(`Server listening on port: ${env.port}`);
    });
  } catch (error) {
    console.error("Database connection failed");
    console.error(error);
    process.exit(1);
  }
}

startServer()

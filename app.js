import express from "express";
import employeeRouter from "#api/employeeRouter";

const app = express();
export default app;

app.use(express.json());

//* "LOGGING" MIDDLE-WARE
app.use((req, res, next) => {
  console.log(req.method + " " + req.originalUrl);
  next();
});

app.get("/", (req, res) => {
  res.status(200).send("Hello employees!");
});

app.use("/employees", employeeRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong");
});

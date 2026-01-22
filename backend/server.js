import express from "express";
import cors from "cors";
import morgan from "morgan";

import { config } from "./src/config/index.js";
import { testDBConnection } from "./src/config/db.js";
import customerRoutes from "./src/routes/customer.routes.js";
import adminRoutes from "./src/routes/admin.routes.js";
import providerRoutes from "./src/routes/provider.routes.js";
import { errorHandler } from "./src/middleware/errorHandler.js";

const app = express();
const PORT = config.PORT || 5000;
const db = await testDBConnection();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded());
app.use(morgan("tiny"));

app.get("/health", (req, res) => {
  res.json({ status: "OK", dbConnected: db });
});

app.use("/api", customerRoutes);
app.use("/api", providerRoutes);
app.use("/api", adminRoutes);

app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});

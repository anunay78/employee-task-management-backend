import express from "express";
import cors from "cors";
import { errorResponse } from "./utils/apiResponse.js";
import errorHandler from "./utils/globalError.js";
import appRouter from  './app.router.js'

const app = express();

app.use(cors()); 
app.use(express.json());

app.use('/api', appRouter);

app.use((req, res, next) => {
  return errorResponse(res, 404, `This path is not available`);
});
app.use(errorHandler);

export default app;

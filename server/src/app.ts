import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import { inngest } from './Configs/inngest.js';
import { serve } from 'inngest/express';

// import userRouter from "./Routes/user.route.js";
import { inngestFunctions } from './Inngest/index.js';

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// routes
app.get('/', (req, res) => {
  res.send('Hello from backend');
});

//Inngest route from interacting asynchronously with inngest cloud
app.use(
  '/api/inngest',
  serve({ client: inngest, functions: inngestFunctions })
);
// Export app, don't listen here
export { app };

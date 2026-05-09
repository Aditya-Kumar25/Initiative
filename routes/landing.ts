import express from "express";

import { Landing }  from "../controllers/Landing.ts";

export const landingrouter = express.Router()

landingrouter.get('/home',Landing)
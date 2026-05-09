import express from "express";
import {listItems,addlist} from "../Controllers/ListController.js";
const router = express.Router();
router.post("/list",listItems);
router.post("/add",addlist);

export default router;
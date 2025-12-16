import { Router } from "express";
import { validate } from "../../middlewares";
import { search } from "./search.controller";
import { searchSchema } from "./search.validator";

const router = Router();

router.get("/", validate(searchSchema), search);

export default router;

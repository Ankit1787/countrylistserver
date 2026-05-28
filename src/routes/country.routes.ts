import { Router } from "express";
import { getCountry, getAllCountries, getCountryNeighbour } from "../controllers/country.controller.js";

const countryRouter = Router();

countryRouter.get("/", getAllCountries);
countryRouter.get("/:id", getCountry);
countryRouter.get("/:id/neighbour", getCountryNeighbour);


export default countryRouter;

import { Router } from "express";
import { getCountry, getAllCountries, getCountryNeighbour } from "../controllers/country.controller";

const countryRouter = Router();

countryRouter.get("/", getAllCountries);
countryRouter.get("/:id", getCountry);
countryRouter.get("/:id/neighbour", getCountryNeighbour);


export default countryRouter;

import { Request, Response } from "express";
import CountryModel from "../models/country.model.js";
import NeighbourModel from "../models/neighbour.model.js";
import { SortOrder } from "mongoose";

function sortList(str: string): Record<string, SortOrder> {
  switch (str) {
    case "a_to_z":
      return { name: 1 };
    case "z_to_a":
      return { name: -1 };
    case "population_high_to_low":
      return { population: -1 };
    case "population_low_to_high":
      return { population: 1 };
    case "area_high_to_low":
      return { area: -1 };
    case "area_low_to_high":
      return { area: 1 };
    default:
      return { name: 1 };
  }
}

function parseCountryId(id: string): number | undefined {
  const value = Number(id);
  return Number.isInteger(value) && value > 0 ? value : undefined;
}

export async function getAllCountries(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const obj = sortList(req.query.sort_by as string);
    const name = req.query.name as string;
    const region = req.query.region as string;
    const subregion = req.query.subregion as string;
    const query: Record<string, unknown> = {};
    if (name) query["name"] = { $regex: name, $options: "i" };
    if (region) query["region"] = { $regex: region, $options: "i" };
    if (subregion) query["subregion"] = { $regex: subregion, $options: "i" };
    const limit = Number(req.query.limit) || 10;
    const page = Number(req.query.page) || 1;
    const total = await CountryModel.countDocuments(query);
    const pages = Math.ceil(total / limit);
    const skip = (page - 1) * limit;
    console.log(query);

    const countries = await CountryModel.find(query)
      .sort(obj)
      .skip(skip)
      .limit(limit)
      .lean();
    // const countries = await CountryModel.find().sort(obj).lean();
    res.json({
      message: "Country List",
      list: countries,
      has_next: page < pages,
      has_prev: page > 1,
      page,
      pages,
      per_page: limit,
      total,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getCountry(
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> {
  const id = parseCountryId(req.params.id);

  if (!id) {
    res.status(404).json({ message: "Country not found", data: {} });
    return;
  }

  try {
    const country = await CountryModel.findOne({ id }).lean();

    if (!country) {
      res.status(404).json({ message: "Country not found" });
      return;
    }

    res.json({ message: "Country Detail", country });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}
export async function getCountryNeighbour(
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> {
  const id = parseCountryId(req.params.id);

  if (!id) {
    res.status(404).json({ message: "Country not found", data: {} });
    return;
  }

  try {
    const country = await CountryModel.findOne({ id }).lean();

    if (!country) {
      res.status(404).json({ message: "Country not found" });
      return;
    }
    const neighbours = await NeighbourModel.find({ country_id: country._id })
      .populate("neighbour_country_id")
      .sort({ id: 1 })
      .lean();
    const neighboursList = neighbours.map(
      (neighbour) => neighbour.neighbour_country_id,
    );

    if (neighboursList?.length === 0) {
      res.status(404).json({ message: "neighbours not found", countries: [] });
    }
    res.json({ message: "Country neighnbours", countries: neighboursList });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

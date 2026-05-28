import { Document, model, Schema } from "mongoose";

export interface Country extends Document {
  id: number;
  name: string;
  cca: string;
  currency_code: string;
  currency: string;
  capital: string;
  region: string;
  subregion: string;
  area: bigint;
  map_url: string;
  population: bigint;
  flag_url: string;
  created_at: Date;
  updated_at: Date;
}

const countrySchema = new Schema<Country>(
  {
    id: { type: Number,  unique: true, index: true },
    name: { type: String,   },
    cca: { type: String,   uppercase: true, unique: true },
    currency_code: { type: String,   uppercase: true },
    currency: { type: String,   },
    capital: { type: String,   },
    region: { type: String,   },
    subregion: { type: String,   },
    area: {
      type: Schema.Types.BigInt,
      
    
    },
    map_url: { type: String,   },
    population: {
      type: Schema.Types.BigInt,
      
    
    },
    flag_url: { type: String,   },
  },
  {
    id: false,
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
    versionKey: false,
  },
);

countrySchema.virtual("neighbours", {
  ref: "Neighbour",
  localField: "_id",
  foreignField: "country_id",
});

const CountryModel = model<Country>("Country", countrySchema);


export default CountryModel;

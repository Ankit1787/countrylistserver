import { Document, model, Schema, Types } from "mongoose";

export interface Neighbour extends Document {
  id: number;
  country_id: Types.ObjectId;
  neighbour_country_id: Types.ObjectId;
  created_at: Date;
  updated_at: Date;
}

const neighbourSchema = new Schema<Neighbour>(
  {
    id: { type: Number, required: true, unique: true, index: true },
    country_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Country",
      index: true,
    },
    neighbour_country_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Country",
      index: true,
    },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
    versionKey: false,
  },
);

neighbourSchema.index({ country_id: 1, neighbour_country_id: 1 }, { unique: true });

const NeighbourModel = model<Neighbour>("Neighbour", neighbourSchema);

export default NeighbourModel;

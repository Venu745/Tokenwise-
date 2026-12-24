
import mongoose, { Schema, models, model } from "mongoose";
import type { PublicReport } from "@/types/report";

interface ReportDocument {
  publicId: string;
  email: string;
  companyName?: string;
  publicReport: PublicReport;
  createdAt: Date;
}

const ReportSchema = new Schema<ReportDocument>(
  {
    publicId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    // Private information
    email: {
      type: String,
      required: true,
      select: false,
    },

    companyName: {
      type: String,
      select: false,
    },

    // Public report information
    publicReport: {
      type: Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Report =
  models.Report ||
  model<ReportDocument>("Report", ReportSchema);

export default Report;

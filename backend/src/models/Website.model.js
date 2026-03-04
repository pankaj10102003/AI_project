import mongoose from "mongoose";

const pageSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  html: {
    type: String,
    required: true
  },
  css: {
    type: String,
    required: true
  }
});

const websiteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    projectName: {
      type: String,
      required: true
    },
    prompt: {
      type: String,
      required: true
    },
    pages: [pageSchema]
  },
  { timestamps: true }
);

const Website = mongoose.model("Website", websiteSchema);

export default Website;

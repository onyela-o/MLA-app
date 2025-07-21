const request = require("supertest");
require("dotenv").config({ path: ".env.bdd" });

const express = require("express");
const mongoose = require("mongoose");
const Exercise = require("../models/exercise.model");
const exerciseRouter = require("../routes/exercises");
const { MongoMemoryServer } = require("mongodb-memory-server");

let mongoServer;
const app = express();
app.use(express.json());
app.use("/exercises", exerciseRouter);

const mongoUri = process.env.MONGODB_URI;
const mongoDb = process.env.MONGODB_DB;
const fullUri = `${mongoUri}/${mongoDb}?authSource=admin`;

jest.setTimeout(35000);

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create({
    binary: { version: "7.0.3" },
  });
  const uri = mongoServer.getUri();

  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("POST /exercises/add", () => {
  it("saves a standard exercise type", async () => {
    const response = await request(app).post("/exercises/add").send({
      username: "John",
      exerciseType: "Running",
      description: "Morning run",
      duration: 30,
      date: new Date().toISOString(),
    });

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Exercise added!");
  });

  it("saves a custom exercise type", async () => {
    const response = await request(app).post("/exercises/add").send({
      username: "Mary",
      exerciseType: "Other",
      description: "Musical Theatre Class at At Your Beat Studio",
      duration: 45,
      date: new Date().toISOString(),
    });

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Exercise added!");
  });

  it("rejects if duration is missing", async () => {
    const response = await request(app).post("/exercises/add").send({
      username: "Sam",
      exerciseType: "Yoga",
      description: "A fantastic, refreshing session",
      date: new Date().toISOString(),
    });

    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBeDefined();
  });
});

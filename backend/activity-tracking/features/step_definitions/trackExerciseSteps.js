const { Before, After, Given, When, Then } = require('@cucumber/cucumber');
require('dotenv').config({ path: '.env.bdd' });
const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const assert = require('assert');

const Exercise = require('../../models/exercise.model');
const exerciseRouter = require('../../routes/exercises'); 

const app = express();
app.use(express.json());
app.use('/exercises', exerciseRouter);

let response;
let testPayload = {};

const fullUri = `${process.env.MONGODB_URI}/${process.env.MONGODB_DB}?authSource=admin`;

Before(async () => {
  await mongoose.connect(fullUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  await Exercise.deleteMany({});
});

After(async () => {
  await mongoose.connection.close();
});

Given('I am a registered user', function () {
  testPayload.username = 'bddUser';
});

When('I submit an exercise with type {string}', async function (type) {
  testPayload = {
    ...testPayload,
    exerciseType: type,
    description: `${type} session`,
    duration: 30,
    date: new Date().toISOString(),
  };

  response = await request(app).post('/exercises/add').send(testPayload);
});

When('I submit an exercise with custom type {string}', async function (customType) {
  testPayload = {
    ...testPayload,
    exerciseType: customType,
    description: `${customType} session`,
    duration: 45,
    date: new Date().toISOString(),
  };

  response = await request(app).post('/exercises/add').send(testPayload);
});

When('I submit an exercise without a duration', async function () {

  testPayload = {};
  
  testPayload = {
    ...testPayload,
    exerciseType: 'Yoga',
    description: 'Relaxing session',
    date: new Date().toISOString(),
  };

  response = await request(app).post('/exercises/add').send(testPayload);
});

Then('it should be saved successfully', function () {
  assert.strictEqual(response.statusCode, 200);
  assert.strictEqual(response.body.message, 'Exercise added!');
});

Then('I should receive a validation error', function () {
  console.log('Validation error response:', response.statusCode, response.body);
  assert.strictEqual(response.statusCode, 400); 
});

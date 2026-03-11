const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
const port = 8080;

app.use(cors());

const uri = "mongodb+srv://ghrwn18_db_user:CBKwngPMZ22LmWpO@cse341-node.dbmr0ed.mongodb.net/";

const client = new MongoClient(uri);

let db;

async function connectDB() {
  await client.connect();
  db = client.db("cse341");
}

connectDB();

app.get('/professional', async (req, res) => {
  const data = await db.collection("professional").findOne({});
  res.json(data);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
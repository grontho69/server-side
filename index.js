const express = require('express')
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();
const port = process.env.PORT || "3000";
app.use(cors());
app.use(express.json());
const uri = "mongodb+srv://assignment-10:dnf7w35K10N6B4Ot@cluster0.pxios99.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
  
    await client.connect();
   


    
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
   
    await client.close();
  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
  res.send('smart server is running')
})

app.listen(port, () => {
  console.log(`smart server is running on port: ${port}`)
})






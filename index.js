const express = require('express')
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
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
   
    const db = client.db()
    const issuesCollection = db.collection('issues');


    app.get('/issues', async (req, res) => {
      const cursor = issuesCollection.find();
      const result = await cursor.toArray();
      res.send(result)
    })


    app.get('/issues/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await issuesCollection.findOne(query);
      res.send(result)
    })


    app.post('/issues',async (req, res) => {
      const newIssue = req.body;
      const result = await issuesCollection.insertOne()
      res.send(result);
    })

    app.patch('/issues/:id', async (req, res) => {
      const id = req.params.id;
      const updateIssue =req.body()
      const query = { _id: new ObjectId(id) }
      const update = {
        $set: { updateIssue }
      }
      const result = await issuesCollection.updateOne(query, update)
      res.send(result)
})



    app.delete('/issues/:id', async (req, res) => {
      const id = req.params.id;
     const query ={_id:new ObjectId(id)}
      const result = await issuesCollection.deleteOne();
      res.send(result);
    })

    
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






const express = require('express')
const cors = require('cors')
const app = express()
const port = 3000
app.use(cors())
app.use(express.json())



const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://assignment-10:0UGd7y4Y3cQBcqUl@cluster0.pxios99.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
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
    
    const db = client.db('assignment-10')
    const usersCollection = db.collection('users')
    const issuesCollection = db.collection('issues')
    const contributionsCollection = db.collection('contributions')


    app.get('/issues',async (req, res) => {
  const result = await issuesCollection.find().toArray()

      res.send(result)
    })

  app.get('/issues/:id',async (req, res) => {
    const {id} = req.params
    console.log(id)
    const result = await issuesCollection.findOne({_id : new ObjectId(id)})
    res.send({
      success:true,
    })
  })
    
    app.get('/recent-complaints', async (req, res) => {
      const cursor = issuesCollection.find().sort({date:-1}).limit(6);
      const result =await cursor .toArray()
      res.send(result);
    })


    
    app.post('/issues', async (req, res) => {
      const data = req.body
      console.log(data)
      const result = await issuesCollection.insertOne(data)
      res.send({
        success: true,
        result
      })
    })



    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
  
   // await client.close();
  }
}
run().catch(console.dir);





app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

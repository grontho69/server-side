const express = require('express');
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;
 
//middleware
app.use(cors());
app.use(express.json())

const uri = "mongodb+srv://assignment-10:0UGd7y4Y3cQBcqUl@cluster0.pxios99.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res) => {
  res.send('sdfgvad')
})

async function run() {
  try {
    await client.connect();

    const db = client.db('assignment-10');
    const issuesCollection = db.collection('issues');
    const contributionCollection = db.collection('contributions');
    const userCollection = db.collection('users');

    app.post('/users', async (req, res) => {
      const newUser = req.body;

      const email = req.body.email;
      const query = { email: email }
      const exisitingUser = await userCollection.findOne(query);
      if (exisitingUser) {
        res.send('user already exits')
      } 
      else {
         const result = await userCollection.insertOne(newUser);
      res.send(result);
      }
     
    })

    app.post('/contributions', async (req, res) => {
      const newContributions = req.body;
      const result = await contributionCollection.insertOne(newContributions);
      res.send(result);
    })

    app.get('/issues', async (req, res) => {
      const cursor = issuesCollection.find();
      const result = await cursor.toArray();
      res.send(result)
    });

    app.get('/issues/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await issuesCollection.findOne(query);
      res.send(result);
    })

    app.post('/issues', async (req, res) => {
      const newIssue = req.body;
      const result = await issuesCollection.insertOne(newIssue);
      res.send(result)
    })

    app.delete('/issues/:id', async (req, res) => {
      const id = req.params.id; 
      const query = { _id: new ObjectId(id) }
      const result = await issuesCollection.deleteOne(query);
      res.send(result);
    })

    app.patch('/issues/:id', async (req, res) => {
      const id = req.params.id;
      const updatedIssues = req.body;
      const query = { _id: new ObjectId(id) }
      const update = {
        $set: updatedIssues 
      }
      const result = await issuesCollection.updateOne(query, update)
      res.send(result);
    })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } catch (err) {
    console.error(err);
  }
 
}

run().catch(console.dir);

app.listen(port, () => {
  console.log('smart server is running')
})

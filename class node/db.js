const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://mehakkatiyarit_db_user:lCo5mG3efIaZB8sr@cluster0.xy4orih.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas!");

    const db = client.db("studentDB");
    const students = db.collection("students");

    await students.insertMany([
      { name: "meena", age: 20, city: "Kanpur" },
      { name: "Reena", age: 22, city: "Lucknow" },
      { name: "Aliya", age: 24, city: "Kanpur" },
      { name: "raliyaa", age: 19, city: "Lucknow" }
    ]);

    console.log("📦 Data inserted successfully!");

    const aggResult = await students.aggregate([
      {
        $match: { age: { $gt: 18 } }   
      },
      {
        $group: {                      
          _id: "$city",
          averageAge: { $avg: "$age" },
          totalStudents: { $sum: 1 }
        }
      },
      {
        $sort: { averageAge: -1 }       
      }
    ]).toArray();

    console.log("\n📊 Aggregation Result:");
    console.table(aggResult);

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();
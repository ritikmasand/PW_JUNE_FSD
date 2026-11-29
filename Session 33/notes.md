## No Sql -> Not only Sql
- NoSQL databases are designed to handle a wide variety of data models, including key-value, document, columnar, and graph formats. They are often used for large sets of distributed data and are known for their scalability and flexibility.
- It has no predefined table structure (schema)

### Example: 
- MongoDB: A document-oriented NoSQL database that stores data in JSON-like format.
- Cassandra: A wide-column store NoSQL database designed for handling large amounts of data across many commodity servers.
- Redis: An in-memory key-value store that can be used as a database, cache, and message broker.

### characteristics of NoSQL Databases:
- Schema-less: NoSQL databases do not require a fixed schema, allowing for more flexible data
- Scalability: They are designed to scale out by distributing data across multiple servers.
- Flexibility: NoSQL databases can handle unstructured, semi-structured, and structured data.

### Example of SQL Database:
- id                  name                age
  1                  Rahul                 25
  2                  Priya                 30   

### Example of NoSQL Database:
{
    
  "id": "1",
  "name": "Rahul",
  "age": 25 
}  

{
    
  "id": "1",
  "name": "Rahul",
}  
### Scaling
- Vertical Scaling: Involves adding more resources (CPU, RAM) to a single server to handle increased load. This approach has limitations as there is a maximum capacity for a single machine.
- Horizontal Scaling: Involves adding more servers to distribute the load. This approach is more effective for handling large amounts of data and traffic, as it allows for better fault tolerance and redundancy.

Database -> server1 --> server2 --> server3

### Flexibility
- NoSQL databases are designed to handle a wide variety of data models, including key-value, document, columnar, and graph formats. They are often used for large sets of distributed data and are known for their scalability and flexibility.

## Sql vs NoSql
- sql - fixed schema, relational, vertical scaling, complex queries, ACID compliance
- nosql - dynamic schema, non-relational, horizontal scaling, simple queries, BASE compliance
- Sql - vertical scaling, NoSql - horizontal scaling
- sql - Tables and Rows, NoSql - Collections and Documents (key-value pairs)
- Sql - language is SQL, NoSql - language is varied (depends on the database)
- Sql - follows ACID properties, NoSql - follows BASE properties

## MongoDB
- MongoDB is a popular NoSQL database.
- data  storage in JSON-like format (BSON)
{
    
  "id": "1",
  "name": "Rahul",
  "age": 25 
}

## MongoDb Architecture
### Application Layer
- const user = {
  id: "1",
  name: "Rahul",
  age: 25
}
### MOngoDB Driver
- The MongoDB driver is a library that allows applications to interact with the MongoDB database.

### MongoDB Server
- The MongoDB server is responsible for storing and managing the data. It handles requests from the application layer and performs operations such as reading, writing, and updating data.

### Storage Engine
- The storage engine is responsible for managing how data is stored on disk. MongoDB supports multiple storage engines, including the default WiredTiger engine, which provides high performance and concurrency.

### Disk and Memory
- MongoDB uses a combination of disk and memory to store data. Frequently accessed data is kept in memory for faster access, while less frequently accessed data is stored on disk.

## Crud Operations
- Create: Insert new documents into a collection. (adding new data)
- Read: Retrieve documents from a collection based on specified criteria. (fetching data)
- Update: Modify existing documents in a collection. (updating data)    
- Delete: Remove documents from a collection. (deleting data)
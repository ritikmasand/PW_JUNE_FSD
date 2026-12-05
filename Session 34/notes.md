## Mongoose
- Mongoose is an Object Data Modelling (ODM) library for MongoDB and Node.js
- In short it acts as a bridge between your Node js application and MongoDB.
- It provides a straight-forward, schema-based solution to model your application data.

## Scheme Validation
- A mogoose schema is a blueprint that defines the structure of a MongoDB document.

- Every Student: 
- name
- Email
- Age

## $match (Filtering)

- It will filter the documents based on a condition.
- Example: find() similar to SQL.
- Example: 
db.orders.aggregate([
  {
    $match: { status: "A" }
  }
])

## grouping
- It will group the documents based on a condition.
db.orders.aggregate([
    {
        $group: {_id: "category"}
    }
])

## $lookup (Joining)
- It will join the documents from two collections.
db.orders.aggregate([
    {
        $lookup: {
            from: "products",
            localField: "product_id",
            foreignField: "_id",
            as: "product_details"
        }
    }
])
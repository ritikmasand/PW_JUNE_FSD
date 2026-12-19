import mongoose, { Mongoose } from "mongoose";
import express from "express";
import { z } from "zod";
const app = express();

app.use(express.json());
await mongoose.connect("mongodb://localhost:27017/schoolDB");
//   {
//     serverSelectionTimeoutMS: 5000,
//   };
// Mongodb Validation layer
const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      minLength: 3,
      trim: true,
    },
    Items: [
      {
        productID: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
          //   unique: true,
        },
        ProductName: String,
        price: {
          type: Number,
          required: true,
          min: [0, "Price cannot be negative"],
        },
        quantity: Number,
      },
    ],
    totalAmount: Number,
  },
  { timestamps: true },
);

const order = mongoose.model("Order", orderSchema);
// const User = mongoose.model("UserPrac", userSchema);
// Zod Schema (API-level validation)

const orderValidation = z.object({
  customerName: z.string().trim().min(3, "Name must be atleast 3 chars"),
  Items: z.array(
    z.object({
      productID: z.string(),
      ProductName: z.string().min(1, "Product is required"),
      price: z.number(),
      quantity: z.number(),
    }),
  ),
  totalAmount: z.number(),
});

app.post("/orders", async (req, res) => {
  try {
    const result = orderValidation.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
      });
    }
    const newOrder = await order.create(result.data);
    res.status(201).json({
      message: "Order created successfully",
      data: newOrder,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
});
// Await User.findOneandUpdate(
// {age:-5},
// {runValidators:true}
//)
// await order.create({
//   customerName: "Ritik",
//   Items: [
//     {
//       productID: "507f1f77bcf86cd799439026",
//       ProductName: "Laptop",
//       price: 100000,
//       quantity: 2,
//     },
//   ],
//   totalAmount: 200000,
// });
app.listen(3000, () => {
  console.log("Server connected");
});

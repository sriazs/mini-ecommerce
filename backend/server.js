import express from 'express';
import cors from 'cors';  
import productRouter from "./routes/products.js";
import adminRoutes from "./routes/admin.js";

const app = express();
app.use(cors());
app.use(express.json());
 
app.use("/admin", adminRoutes);
app.use("/product", productRouter);


const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


import express from "express";
import cors from "cors";
import { ENV } from "./config/env";
import healthRoutes from "./routes/health";
import customerRoutes from "./routes/customerRoutes";
import productRoutes from "./routes/productRoutes";
import paymentRoutes from "./routes/paymentRoutes";
import deliveryRoutes from "./routes/deliveryRoutes";
import couponRoutes from "./routes/couponRoutes";
import salesRoutes from "./routes/salesRoutes";
import filterOptionsRoutes from "./routes/filterOptionsRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/health", healthRoutes);
app.use("/sales", salesRoutes);
app.use("/customers", customerRoutes);
app.use("/products", productRoutes);
app.use("/payments", paymentRoutes);
app.use("/deliveries", deliveryRoutes);
app.use("/coupons", couponRoutes);
app.use("/filter-options", filterOptionsRoutes);

app.get("/", (_, res) => {
  res.send("API de Analytics de Restaurante rodando");
});

const PORT = ENV.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));

// packages
import path from "path";
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
// Si estás usando ES Modules, es mejor importar el paquete 'mongoose' aquí 
// si planeas usarlo directamente en index.js, aunque tu db.js ya lo hace.
// import mongoose from "mongoose"; 

// Utiles y Configuración
import connectDB from "./config/db.js";

// Importaciones de Rutas (Ajustadas a la estructura común: ./routes/archivo.js)
import userRoutes from "./routes/userRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import orderRoutes from "./routes/orderRoutes.js"; // <--- ESTO ES LO QUE ESTABA MAL

// Cargar variables de entorno inmediatamente
dotenv.config();

// Conexión a la DB
connectDB();

const app = express();
const port = process.env.PORT || 5000;

// Middlewares (CORS y Parseo de cuerpo)
// NOTA: Si necesitas CORS, asegúrate de haberlo importado si lo usas con una configuración específica
// import cors from "cors";
// app.use(cors()); 

app.use(express.json()); // Permite parsear JSON del cuerpo de la petición
app.use(express.urlencoded({ extended: true })); // Permite parsear datos de formulario
app.use(cookieParser()); // Permite manejar cookies

// Rutas de API
app.use("/api/users", userRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/orders", orderRoutes);

// Ruta de configuración (PayPal)
app.get("/api/config/paypal", (req, res) => {
  res.send({ clientId: process.env.PAYPAL_CLIENT_ID });
});

// Configuración para servir archivos estáticos (ej. imágenes subidas)
const __dirname = path.resolve();
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));

// Inicio del servidor
app.listen(port, () => console.log(`Server running on port: ${port} (Environment: ${process.env.NODE_ENV || 'Development'})`));

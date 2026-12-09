// src/server.js
require("dotenv").config();
const connectMongo = require("./db/mongo"); // Importación correcta sin llaves
const app = require("./app");

const PORT = process.env.PORT || 3000;

connectMongo()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server corriendo en puerto ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error de conexión:", err.message);
    process.exit(1);
  });
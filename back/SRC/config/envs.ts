//Importar variables de entorno de la librería dotenv y exportarla junto con el puerto a usar para su uso en index.ts

import "dotenv/config";

export const PORT = process.env.PORT || 3005
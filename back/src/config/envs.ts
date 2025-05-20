//Se crean las variables de entorno


import "dotenv/config";

export const PORT:number = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;


//El propósito de este archivo es levantar o iniciar el servidor una vez que este armado en el server.ts
//Se importan tanto el puerto como el servidor ya armado. (línea 6 a 7)



import { PORT } from "./config/envs";
import  server  from "./server";

server.listen(PORT, () => console.log(`Server on port ${PORT}`));

//Importamos el servidor de ./server (línea 3) y el puerto de ./config/envs (línea 4) para que el servidor escuche en el puerto indicado.

import server from "./server";  
import { PORT } from "./config/envs";

server.listen(PORT, () => {
    console.log(`Servidor escuchando en el PORT: ${PORT}`);
    
})

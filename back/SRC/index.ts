//Importamos el servidor de ./server (línea 5) y el puerto de ./config/envs (línea 6) para que el servidor escuche en el puerto indicado.
//Importamos reflect-metadata  de la librería reflect-metadata  para que funcione el ORM. (línea 7)
//Importamos la configuración de conexión de la base de datos ./config/appDataSource (línea 8) y listo tenemos a typeORM de intermediario entre el servidor(nuestra api) y la base de datos (postgres) (línea 11)

import server from "./server";  
import { PORT } from "./config/envs";
import "reflect-metadata";
import { AppDataSource } from "./config/appDataSource";


AppDataSource.initialize()
    .then(res => {
        console.log("Conexión a la base de datos exitosa");
        server.listen(PORT, () => {
            console.log(`Servidor escuchando en el PORT: ${PORT}`);
        })
        
    })
   
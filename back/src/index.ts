import { config } from "./config/envs";
import  server  from "./server";
import { AppDataSource } from "./config/data-source";   
import "reflect-metadata"

AppDataSource.initialize()
.then( () => {

    console.log("Conexión a la base de datos establecida")
    server.listen(config.PORT, () => console.log(`Server on port ${config.PORT}`));    
})
.catch((error) => {
    console.log("Error al conectar a la base de datos")
    console.log(error)
})



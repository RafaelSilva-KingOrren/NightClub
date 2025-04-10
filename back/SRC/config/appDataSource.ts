//Importamos de la librería typeorm el data source. Para configurar la base de dtaos a postgres. Y esto lo exportamos para su uso en ./index.ts

import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "dasiru",
    database: "pm3database",
    synchronize: true,
    logging: true,
    entities: [],
    subscribers: [],
    migrations: [],
})
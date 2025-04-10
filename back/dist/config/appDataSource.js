"use strict";
//Importamos de la librería typeorm el data source. Para configurar la base de dtaos a postgres. Y esto lo exportamos para su uso en ./index.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
exports.AppDataSource = new typeorm_1.DataSource({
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
});

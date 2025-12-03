import { SupportedDatabaseTypes } from "../core/databaseConfig.js";
import { config as dotenvConfig } from "dotenv";
import { Config } from "../interface/config.js";
dotenvConfig();


export default {
    token: "MTQ0MDMyOTkxODI2NDExOTM5Ng.Gx5QTk.LeA97M2_62QACRB0SpOJ8sbQhIZ_vVFSw92Bz8",
    embedColor: "#06c2fb",
    defaultLanguage: "en",
    debugMode: true,
    allowedServers: ["1367463492730355793"], // Example server IDs
    prefix: "!",
    developers: ["1000711739031162910"],
    database: {
        type: SupportedDatabaseTypes.MongoDB,
        url: "mongodb+srv://lazy:ezz2010@quests.uzjetoo.mongodb.net/",
    },


} as Config

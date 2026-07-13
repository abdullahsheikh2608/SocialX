import "dotenv/config";
import app from "./src/app.js";
import pool from "./src/config/db.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {

        await pool.query("SELECT NOW()");

        console.log("Database Connected");

        app.listen(PORT, () => {
            console.log(`Server Running on Port ${PORT}`);
        });

    } catch (error) {

        console.error("Database Connection Failed");
        console.error(error.message);

    }
}

startServer();
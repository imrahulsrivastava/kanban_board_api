import connectDB from "./config/db.config.js";
import app from "./app.js";

const PORT = process.env.PORT || 5000;

connectDB()
   .then((connectionInstance) => {
      console.log("\nMongoDB connection successful");
      console.log(`Host: ${connectionInstance.connection.host}\n`);

      app.on("error", (error) => {
         console.error(`Error: ${error.message}`);
      });

      app.listen(PORT, () => {
         console.log(`Server is running on http://localhost:${PORT}\n`);
      });
   })
   .catch(() => {
      if (error.name === "MongoParseError") {
         console.error("Error: Invalid Mongo URI");
      } else if (error.name === "MongoNetworkError") {
         console.error("\nMongoDB connetion failed");
         console.error(`Error: ${error.message}\n`);
      } else {
         console.error("Something went wrong !!");
      }
      process.exitCode = 1;
   });

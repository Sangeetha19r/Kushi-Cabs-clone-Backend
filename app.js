const express = require("express");
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const bodyParser = require("body-parser");
const connectDB = require("./DB.js");

// Load environment variables
dotenv.config();

// Middleware
app.use(cors());
app.use(express.static("Public"));
app.use("/Public", express.static(path.join(__dirname, "Public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/Public/CarImages", express.static(path.join(__dirname, "Public/CarImages")));

// Routes imports
const OneWayRouter = require("./Routes/Home/OutSation/OnewayRoutes.js");
const RoundWayBookingRouter = require("./Routes/Home/OutSation/RoundWayBookingRoutes.js");
const AirportTaxiBookingRouters = require("./Routes/Home/Airport/AirportTaxiBookingRoutes.js");
const LocalTaxiBookingRouter = require("./Routes/Home/Local/LocalTaxiBookingRoutes.js");
const TaxiRouter = require("./Routes/CarBooking/TaxiRoutes");
const AirportTaxiRouter = require("./Routes/CarBooking/AirportTaxiRoutes.js");
const OutstatationTaxiRouter = require("./Routes/CarBooking/OutstationTaxiRoutes.js");
const LocalTaxiRouter = require("./Routes/CarBooking/LocalTaxiRoutes.js");
const CarBrandRouter = require("./Routes/ExploreCars/CarBrandRoutes.js");
const CarYearRouter = require("./Routes/ExploreCars/CarYearRoutes.js");
const KilometerDrivenRoutes = require("./Routes/ExploreCars/KilometerDrivenRoutes.js");
const FuelTypeRoutes = require("./Routes/ExploreCars/FuelTypeRoutes");
const CarBodyTypeRoutes = require("./Routes/ExploreCars/CarBodyTypeRoutes");
const TransmissionTypeRoutes = require("./Routes/ExploreCars/TransmissionTypeRoutes.js");
const CarSeatTypeRoutes = require("./Routes/ExploreCars/CarSeatTypeRoutes.js");
const RtoRoutes = require("./Routes/ExploreCars/RtoRoutes");
const SellCarListRoutes = require("./Routes/SellCarListRoutes.js");
const RequestDriverRoutes = require("./Routes/requestDriverRoutes.js");
const DataCollectionRoutes = require("./Routes/DataCollectionRoutes.js");
const CarBookingEndRoutes = require("./Routes/CarBookingEndRoutes.js");
const carSellingRoutes = require("./Routes/carSellingRoutes.js");
const userRouter = require("./Routes/UserRoutes.js"); 
const AdminRoutes = require ("./Routes/AdminRoutes.js")

// Register routes
app.use("/api/OneWayRouter", OneWayRouter);
app.use("/api/RoundWayBookingRouter", RoundWayBookingRouter);
app.use("/api/AirportTaxiBookingRouter", AirportTaxiBookingRouters);
app.use("/api/LocalTaxiBookingRouter", LocalTaxiBookingRouter);
app.use("/api/TaxiRouter", TaxiRouter);
app.use("/api/AirportTaxi", AirportTaxiRouter);
app.use("/api/OutstatationTaxi", OutstatationTaxiRouter);
app.use("/api/LocalTaxi", LocalTaxiRouter);
app.use("/api/CarBrand", CarBrandRouter);
app.use("/api/CarYear", CarYearRouter);
app.use("/api/KilometerDriven", KilometerDrivenRoutes);
app.use("/api/FuelType", FuelTypeRoutes);
app.use("/api/CarBodyType", CarBodyTypeRoutes);
app.use("/api/TransmissionType", TransmissionTypeRoutes);
app.use("/api/CarSeatType", CarSeatTypeRoutes);
app.use("/api/RtoRoutes", RtoRoutes);
app.use("/api/SellCarList", SellCarListRoutes);
app.use("/api/RequestDriver", RequestDriverRoutes);
app.use("/api/DataCollectionRoutes", DataCollectionRoutes);
app.use("/api/CarBookingEndRoutes", CarBookingEndRoutes);
app.use("/api/carSellingRoutes", carSellingRoutes);
app.use("/api/user", userRouter); 
app.use("/api/admin",AdminRoutes)

// Start server after DB connection
const startServer = async () => {
  try {
    await connectDB();
    app.listen(process.env.PORT, () => {
      console.log(`✅ Server is running on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start the server:", error);
  }
};

startServer();

require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });

const mongoose = require("mongoose");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const mapToken = process.env.MAP_TOKEN;

if (!mapToken) {
    throw new Error("MAP_TOKEN is missing. Check your root .env file.");
}

const geocodingClient = mbxGeocoding({ accessToken: mapToken });

async function getListingWithCoordinates(listing) {
    const query = `${listing.location}, ${listing.country}`;

    const response = await geocodingClient.forwardGeocode({
        query,
        limit: 1
    }).send();

    const feature = response.body.features[0];

    if (!feature || !feature.geometry || !Array.isArray(feature.geometry.coordinates)) {
        throw new Error(`Could not find coordinates for: ${query}`);
    }

    return {
        ...listing,
        geometry: feature.geometry,
        owner: "6ae775c464ca1b2d1bb582ed"
    };
}

async function initDB() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("Connected to DB");

        const listingsWithCoordinates = await Promise.all(
            initData.data.map(getListingWithCoordinates)
        );

        await Listing.deleteMany({});

        await Listing.insertMany(listingsWithCoordinates);
        console.log(`${listingsWithCoordinates.length} listings were initialized with coordinates.`);
    } catch (err) {
        console.error("Database initialization failed:", err);
    } finally {
        await mongoose.connection.close();
    }
}

initDB();
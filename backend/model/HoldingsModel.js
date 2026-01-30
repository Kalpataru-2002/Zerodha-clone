const mongoose = require("mongoose");

const HoldingSchema = require("../schemas/HoldingsSchema");

const HoldingdModel = mongoose.model("holding", HoldingSchema);

module.exports = HoldingdModel;
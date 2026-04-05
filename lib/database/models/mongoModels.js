const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
	username: {
		type: String,
		required: true,
		unique: true,
		trim: true
	},
	password: {
		type: String,
		required: true
	}
}, { timestamps: true });

const todoSchema = new mongoose.Schema({
	text: String,
	completed: Boolean,
	userId: String
}, { timestamps: true });

module.exports = {
	User: mongoose.model("User", userSchema),
	Todo: mongoose.model("Todo", todoSchema)
};
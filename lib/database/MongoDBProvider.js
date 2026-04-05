const mongoose = require("mongoose");
const DatabaseProvider = require("./DatabaseProvider");
const { User, Todo } = require("./models/mongoModels");

class MongoDBProvider extends DatabaseProvider {
	constructor() {
		super();
		this.providerKey = "mongodb";
		this.providerLabel = "MongoDB";
	}

	// USERS
	async createUser(username, password) {
		const user = await User.create({ username, password });
		return { id: String(user._id), username, password };
	}

	async findUserByUsername(username) {
		const user = await User.findOne({ username }).lean();
		if (!user) return null;
		return { id: String(user._id), ...user };
	}

	// TODOS
	async getTodos(userId) {
		return await Todo.find({ userId }).lean();
	}

	async createTodo(text, userId) {
		return await Todo.create({ text, completed: false, userId });
	}
	
	async connect() {
		await mongoose.connect(process.env.MONGO_URI);
		console.log("MongoDB connected");
	}

	async updateTodo(id, userId, updates) {
		if (!mongoose.Types.ObjectId.isValid(id)) return null;

		const todo = await Todo.findOneAndUpdate(
			{ _id: id, userId },
			updates,
			{ new: true }
		).lean();
		return todo ? { ...todo, _id: String(todo._id) } : null;
	}

	async deleteTodo(id, userId) {
		if (!mongoose.Types.ObjectId.isValid(id)) return false;

		const deleted = await Todo.findOneAndDelete({ _id: id, userId }).lean();
		return !!deleted;
	}
}

module.exports = MongoDBProvider;
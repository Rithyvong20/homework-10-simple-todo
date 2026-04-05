const { createClient } = require("@supabase/supabase-js");
const DatabaseProvider = require("./DatabaseProvider");

class SupabaseProvider extends DatabaseProvider {
	constructor() {
		super();
		this.providerKey = "supabase";
		this.providerLabel = "Supabase";
		this.supabase = null;
	}

	// USERS
	async createUser(username, password) {
		const { data } = await this.supabase
			.from("users")
			.insert([{ username, password }])
			.select();
		return { id: data[0].id, username, password };
	}

	async findUserByUsername(username) {
		const { data } = await this.supabase
			.from("users")
			.select("*")
			.eq("username", username);
		return data[0];
	}

	// TODOS
	async getTodos(userId) {
		const { data } = await this.supabase
			.from("todos")
			.select("*")
			.eq("user_id", userId);
		return data;
	}

	async createTodo(text, userId) {
		const { data } = await this.supabase
			.from("todos")
			.insert([{ text, completed: false, user_id: userId }])
			.select();
		return data[0];
	}

	async connect() {
		this.supabase = createClient(
			process.env.SUPABASE_URL,
			process.env.SUPABASE_KEY
		);
		console.log("Supabase connected");
	}

	async updateTodo(id, userId, updates) {
		const { data, error } = await this.supabase
			.from("todos")
			.update(updates)
			.eq("id", id)
			.eq("user_id", userId)
			.select();

		if (error) throw error;
		return data[0];
	}

	async deleteTodo(id, userId) {
		const { error } = await this.supabase
				.from("todos")
			.delete()
			.eq("id", id)
			.eq("user_id", userId);

		if (error) throw error;
		return true;
	}
}

module.exports = SupabaseProvider;
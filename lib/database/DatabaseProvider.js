class DatabaseProvider {
	constructor() {
		this.providerKey = null;
		this.providerLabel = null;
	}

	async createUser() { 
		throw new Error("Not implemented"); 
	}

	async findUserByUsername() { 
		throw new Error("Not implemented"); 
	}
	
	async getTodos() {
		throw new Error("getTodos must be implemented");
	}

	async createTodo(text, userId) {
		throw new Error("createTodo must be implemented");
	}

	async updateTodo(id, userId, updates) {
		throw new Error("updateTodo must be implemented");
	}

	async deleteTodo(id, userId) {
		throw new Error("deleteTodo must be implemented");
	}
}

module.exports = DatabaseProvider;
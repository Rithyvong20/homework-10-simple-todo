const MongoDBProvider = require("./MongoDBProvider");
const SupabaseProvider = require("./SupabaseProvider");

async function createDatabaseProvider() {
	const type = process.env.DB_TYPE;

	let provider;

	if (type === "mongodb") {
		provider = new MongoDBProvider();
	} else if (type === "supabase") {
		provider = new SupabaseProvider();
	} else {
		throw new Error("Invalid DB_TYPE");
	}

	await provider.connect();
	return provider;
}

module.exports = createDatabaseProvider;
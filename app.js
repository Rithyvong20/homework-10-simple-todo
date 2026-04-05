require("dotenv").config();
const express = require("express");
const { engine } = require("express-handlebars");
const session = require("express-session");
const bcrypt = require("bcrypt");
const createDatabaseProvider = require("./lib/database/createDatabaseProvider");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(session({
	secret: process.env.SESSION_SECRET || "secret123",
	resave: false,
	saveUninitialized: false
}));

app.engine("handlebars", engine({
	defaultLayout: "main"
}));
app.set("view engine", "handlebars");

function requireAuth(req, res, next) {
	if (!req.session.user) return res.redirect("/login");
	next();
}

(async () => {
	const db = await createDatabaseProvider();

	// HOME
	app.get("/", requireAuth, async (req, res) => {
		const todos = await db.getTodos(req.session.user.id);
		res.render("home", { todos, user: req.session.user });
	});

	// REGISTER
	app.get("/register", (req, res) => res.render("register"));

	app.post("/register", async (req, res) => {
		const { username, password } = req.body;
		const hash = await bcrypt.hash(password, 10);
		const user = await db.createUser(username, hash);
		req.session.user = user;
		res.redirect("/");
	});

	// LOGIN
	app.get("/login", (req, res) => res.render("login"));

	app.post("/login", async (req, res) => {
		const { username, password } = req.body;
		const user = await db.findUserByUsername(username);
		if (!user) return res.redirect("/login");

		const valid = await bcrypt.compare(password, user.password);
		if (!valid) return res.redirect("/login");

		req.session.user = user;
		res.redirect("/");
	});

	// LOGOUT
	app.get("/logout", (req, res) => {
		req.session.destroy(() => res.redirect("/login"));
	});

	// TODOS
	app.post("/add", requireAuth, async (req, res) => {
		await db.createTodo(req.body.text, req.session.user.id);
		res.redirect("/");
	});

	app.post("/update/:id", requireAuth, async (req, res) => {
		await db.updateTodo(req.params.id, req.session.user.id, { completed: true });
		res.redirect("/");
	});

	app.post("/delete/:id", requireAuth, async (req, res) => {
		await db.deleteTodo(req.params.id, req.session.user.id);
		res.redirect("/");
	});

	app.listen(process.env.PORT || 3000, () =>
		console.log(`Server running at http://localhost:${process.env.PORT || 3000}`)
	);
})();
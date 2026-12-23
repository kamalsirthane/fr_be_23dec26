const express = require("express");
const cors = require("cors");
const mysql2 = require("mysql2");
const PORT = process.env.PORT || 9000;

const app = express();
app.use(cors());
app.use(express.json());

const con = mysql2.createConnection({
	user : "sql12843011",
	password : "8ZjdeIh7g5",
	host : "sql12.freesqldatabase.com",
	database : "sql12843011"
});

app.post("/sr", (req, res) => {
	let name = req.body.name;
	let food = req.body.food;
	let review = req.body.review;

	let sql = "insert into foodreview(name, food, review) values (?, ?, ?)";
	let data = [name, food, review];
	con.execute(sql, data, (error, response) => {
		if (error)
			res.send(error);
		else
			res.send(response);
	});
});

app.get("/gr", (req, res) => {
	let sql = "select name, food, review from foodreview";
	con.execute(sql, (error, response) => {
		if (error)
			res.send(error);
		else
			res.send(response);
	});
});

app.listen( PORT, () => {
	console.log("ready to serve @ 9000");

});










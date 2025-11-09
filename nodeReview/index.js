console.log("Hello World");
import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) =>{
    res.send("hello from Express!")
});

app.get("/users", (req, res) => {
    res.json([{ name: "Alice"}, {name: "Bob"}]);
});

app.get("/users/:id", (req, res) => {
    console.log("query: ", req.query);
    console.log("params: ", req.params);
    res.json([{ name: "Alice"}, {name: "Bob"}]);
});



app.listen(PORT, () =>{
    console.log(`Server is running on http://localhost:${PORT}`);
});
var express = require("express");
var cors = require("cors");

var app = express();

app.use(cors());
app.use(express.json());

app.post("/feedback", function(req, res) {

    var name = req.body.studentName;
    var feedback = req.body.studentFeedback;

    console.log("Student Name: " + name);
    console.log("Student Feedback: " + feedback);

    res.json({
        message: "Thank you " + name + "! Your feedback received successfully."
    });

});

var PORT = process.env.PORT || 3000;

app.listen(PORT, function() {
    console.log("Server is running on port " + PORT);
});
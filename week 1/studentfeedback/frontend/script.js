
var form = document.getElementById("feedbackForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;

    var feedback = document.getElementById("feedback").value;

    fetch("https://studentfeedback-api-1g2o.onrender.com/feedback", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            studentName: name,
            studentFeedback: feedback
        })

    })

    .then(function(response) {
        return response.json();
    })

    .then(function(data) {
        document.getElementById("result").innerText = data.message;
    })

    .catch(function(error) {
        document.getElementById("result").innerText = "Something went wrong!";
    });

});

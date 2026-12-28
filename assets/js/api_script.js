document.getElementById("getJokeButton").addEventListener("click", function() {

    var limit = parseInt(document.getElementById("jokeCount").value, 10);
    var maxLimit = 10;

    var JOKE_URL = "https://v2.jokeapi.dev/joke/Any";

    if (isNaN(limit) || limit > maxLimit || limit <= 0) {
        $("#jokeResponse").text(
            "Please enter a valid number of jokes between 1 and 10."
        );
        return;
    }

    $("#jokeResponse").text("Loading jokes...");

    $.ajax({
        method: "GET",
        url: JOKE_URL + "?amount=" + limit + "&safe-mode",
        dataType: "json",

        success: function(result) {

            if (result.error) {
                $("#jokeResponse").text("Unable to retrieve jokes.");
                return;
            }

            var jokes = result.jokes || [result];

            var jokeText = jokes.map(function(jokeObj) {

                if (jokeObj.type === "single") {
                    return jokeObj.joke;
                }

                return jokeObj.setup + " " + jokeObj.delivery;

            });

            $("#jokeResponse").empty();

            jokeText.forEach(function(joke) {
                $("<p>")
                    .text(joke)
                    .css("margin-bottom", "15px")
                    .appendTo("#jokeResponse");
            });
        },

        error: function(jqXHR) {
            console.error("Error:", jqXHR.status, jqXHR.responseText);
            $("#jokeResponse").text("Failed to retrieve jokes.");
        }
    });
});

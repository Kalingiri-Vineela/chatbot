function sendMessage() {
    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if (message === "") return;

    let chatBox = document.getElementById("chatBox");

    // Show user message
    let userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.innerText = message;
    chatBox.appendChild(userDiv);

    // Show bot reply
    let botDiv = document.createElement("div");
    botDiv.className = "bot-message";
    botDiv.innerText = getBotReply(message);
    chatBox.appendChild(botDiv);

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(question) {
    question = question.toLowerCase();

    // QUESTION 1
    if (question.includes("your name")) {
        return "My name is Simple Chatbot 🤖";
    }

    // QUESTION 2
    else if (question.includes("what is html")) {
        return "HTML stands for HyperText Markup Language. It is used to create web pages.";
    }

    // QUESTION 3
    else if (question.includes("what is css")) {
        return "CSS stands for Cascading Style Sheets. It is used to style web pages.";
    }

    // QUESTION 4
    else if (question.includes("what is javascript")) {
        return "JavaScript is a programming language used to make web pages interactive.";
    }
    else if (question.includes("hello"))
    {
        return "Hai, How can I help you.";
    }

    // QUESTION 5
    else if (question.includes("who created you")) {
        return "I was created by a student using HTML, CSS, JavaScript, and Bootstrap 😊";
    }

    // DEFAULT ANSWER
    else {
        return "Sorry, I can answer only predefined questions.";
    }
}

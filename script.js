const API_KEY = "YOUR_GROQ_API_KEY";
async function sendMessage() {

    let input = document.getElementById("message");
    let chat = document.getElementById("chat-box");
    let message = input.value.trim();

    if (message === "") return;

    let user = document.createElement("p");
    user.className = "user";
    user.textContent = "You: " + message;
    chat.appendChild(user);

    input.value = "";

    let bot = document.createElement("p");
    bot.className = "bot";
    bot.textContent = "AI: Thinking...";
    chat.appendChild(bot);

    try {

        let response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + API_KEY
                },

                body: JSON.stringify({
                    model: "openai/gpt-oss-20b",
                    messages: [
                        {
                            role: "user",
                            content: message
                        }
                    ]
                })
            }
        );

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error.message);
        }

        bot.textContent = "AI: " +
            data.choices[0].message.content;

    } catch (error) {
        bot.textContent = "Error: " + error.message;
    }

    chat.scrollTop = chat.scrollHeight;
}

document.getElementById("message")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });
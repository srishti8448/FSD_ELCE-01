const EventEmitter = require("events");

const emitter = new EventEmitter();

function signup(username, email, password) {
    if (!username || !email || !password) {
        emitter.emit("error", "All fields are required");
        return;
    }

    emitter.emit("signup", username);
}

// Event for successful signup
emitter.on("signup", (username) => {
    console.log(`Signup successful! Welcome ${username}`);
});

// Event for error
emitter.on("error", (message) => {
    console.log(`Signup failed: ${message}`);
});

// Signup
signup("Srishti", "srishti@gmail.com", "12345");
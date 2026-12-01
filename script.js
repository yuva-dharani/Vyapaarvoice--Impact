
// VyapaarVoice Impact
// Business Dashboard Functionality

let totalSales = 0;
let totalExpenses = 0;
let totalProducts = 0;

// Update dashboard values
function updateDashboard() {
    document.getElementById("sales").innerText =
        "₹" + totalSales.toFixed(2);

    document.getElementById("expenses").innerText =
        "₹" + totalExpenses.toFixed(2);

    document.getElementById("products").innerText =
        totalProducts;

    let profit = totalSales - totalExpenses;

    document.getElementById("profit").innerText =
        "₹" + profit.toFixed(2);
}

// Add a new sale
function addSale() {

    let product = document.getElementById("productName").value.trim();

    let amount = Number(
        document.getElementById("saleAmount").value
    );

    if (product === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid product name and amount.");
        return;
    }

    totalSales += amount;
    totalProducts++;

    updateDashboard();

    alert("Sale recorded successfully!");

    document.getElementById("productName").value = "";
    document.getElementById("saleAmount").value = "";
}

// Voice Assistant
function startVoice() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        document.getElementById("voiceResult").innerText =
            "Voice recognition is not supported. Please try Google Chrome.";
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    document.getElementById("voiceResult").innerText =
        "Listening... Please speak now.";

    recognition.onresult = function(event) {

        let speech =
            event.results[0][0].transcript;

        document.getElementById("voiceResult").innerText =
            "You said: " + speech;

        processVoiceCommand(speech);
    };

    recognition.onerror = function(event) {

        document.getElementById("voiceResult").innerText =
            "Voice error: " + event.error;
    };

    recognition.start();
}

// Process simple voice commands
function processVoiceCommand(speech) {

    let command = speech.toLowerCase();

    if (command.includes("total sales")) {

        document.getElementById("voiceResult").innerText =
            "Your total sales are ₹" + totalSales.toFixed(2);

    } else if (command.includes("total expenses")) {

        document.getElementById("voiceResult").innerText =
            "Your total expenses are ₹" + totalExpenses.toFixed(2);

    } else if (command.includes("profit")) {

        let profit = totalSales - totalExpenses;

        document.getElementById("voiceResult").innerText =
            "Your estimated profit is ₹" + profit.toFixed(2);

    } else if (command.includes("sales of")) {

    let amount = command.match(/\d+(\.\d+)?/);

    if (amount) {
        document.getElementById("saleAmount").value = amount[0];

        document.getElementById("voiceResult").innerText =
            "Sale amount ₹" + amount[0] +
            " detected. Please click Record Sale.";
    }
} else if (
    command.includes("show inventory") ||
    command.includes("check stock")
) {
    document.getElementById("voiceResult").innerText =
        "Opening Inventory section.";

    document.getElementById("inventory").scrollIntoView({
        behavior: "smooth"
    });
}

else if (command.includes("show sales")) {
    document.getElementById("voiceResult").innerText =
        "Opening Sales section.";

    document.getElementById("sales").scrollIntoView({
        behavior: "smooth"
    });
} else {

        document.getElementById("voiceResult").innerText =
            "Voice received: " + speech +
            ". This command is not yet supported.";
    }
}

// Initialize dashboard
updateDashboard();

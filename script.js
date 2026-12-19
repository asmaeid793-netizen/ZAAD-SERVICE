/* ==============================
   ZAAD SERVICE APPLICATION
============================== */

// HTML ELEMENTS
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const cancelBtn = document.getElementById("cancelBtn");

let balance = Number(localStorage.getItem("zaadBalance"));

if (!Number.isFinite(balance) || balance < 0) {
    balance = 250;
    localStorage.setItem("zaadBalance", balance);
}

// TRANSACTIONS
let transactions = [];

try {
    transactions = JSON.parse(
        localStorage.getItem("zaadTransactions") || "[]"
    );

    if (!Array.isArray(transactions)) {
        transactions = [];
    }
} catch {
    transactions = [];
}

// SAVE DATA
function saveData() {
    localStorage.setItem("zaadBalance", balance);

    localStorage.setItem(
        "zaadTransactions",
        JSON.stringify(transactions)
    );
}

// GET VALID AMOUNT
function getAmount(message) {

    let value = prompt(message);

    if (value === null || value.trim() === "") {
        return null;
    }

    // Remove dollar signs, commas and spaces
    value = value.replace(/[$,\s]/g, "");

    const amount = Number(value);

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return null;
    }

    return amount;
}

// RECORD TRANSACTION
function saveTransaction(name, amount, phone = "") {

    transactions.push({
        name: name,
        amount: amount,
        phone: phone,
        date: new Date().toLocaleString()
    });

    saveData();
}

// SHOW BALANCE
function showBalance() {

    alert("Your Balance is $" + balance.toFixed(2));

}

// SEND MONEY
function sendMoney() {

    let phone = prompt("Enter Phone Number:");

    if (phone === null || phone.trim() === "") {
        return;
    }

    let amount = getAmount("Enter Amount:");

    if (amount === null) return;

    if (amount > balance) {
        alert("Insufficient Balance!");
        return;
    }

    balance -= amount;

    saveTransaction("Send Money", amount, phone);

    alert("Money Sent Successfully!\nAmount: $" + amount.toFixed(2));

}

// WITHDRAW CASH
function withdrawCash() {

    let amount = getAmount("Enter Withdrawal Amount:");

    if (amount === null) return;

    if (amount > balance) {
        alert("Insufficient Balance!");
        return;
    }

    balance -= amount;

    saveTransaction("Withdraw Cash", amount);

    alert("Withdrawal Successful!");

}

// PAY BILL
function payBill() {

    let amount = getAmount("Enter Bill Amount:");

    if (amount === null) return;

    if (amount > balance) {
        alert("Insufficient Balance!");
        return;
    }

    balance -= amount;

    saveTransaction("Pay Bill", amount);

    alert("Bill Paid Successfully!");

}

// SHOW TRANSACTIONS
function showTransactions() {

    if (transactions.length === 0) {
        alert("No Transactions Found!");
        return;
    }

    let result = transactions.map((item, index) => {
        return (
            (index + 1) + ". " +
            item.name + " - $" +
            item.amount.toFixed(2) +
            "\n" + item.date
        );
    });

    alert(result.join("\n\n"));

}

// OTHER OPTIONS
function generateEVoucher() {

    let phone = prompt("Enter Phone Number:");

    if (phone === null || phone.trim() === "") {
        alert("Phone number is required!");
        return;
    }

    let amountInput = prompt("Enter Voucher Amount:");

    if (amountInput === null || amountInput.trim() === "") {
        alert("Amount is required!");
        return;
    }

    let amount = Number(
        amountInput.replace(/[$,\s]/g, "")
    );

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid amount!");
        return;
    }

    if (amount > balance) {
        alert("Insufficient Balance!");
        return;
    }

    balance -= amount;

    let voucherCode =
        "ZAAD-" +
        Math.random().toString(36).substring(2, 8).toUpperCase();

    let voucher = {
        phone: phone,
        amount: amount,
        code: voucherCode,
        date: new Date().toLocaleString()
    };

    let vouchers = JSON.parse(
        localStorage.getItem("zaadVouchers") || "[]"
    );

    vouchers.push(voucher);

    localStorage.setItem(
        "zaadVouchers",
        JSON.stringify(vouchers)
    );

    saveTransaction("E-Voucher", amount, phone);

    alert(
        "E-Voucher Created Successfully!\n\n" +
        "Phone: " + phone + "\n" +
        "Amount: $" + amount.toFixed(2) + "\n" +
        "Voucher Code: " + voucherCode
    );
}


// OTHER OPTIONS
// ACCOUNT MANAGEMENT
function accountManagement() {

    let choice = prompt(
        "ACCOUNT MANAGEMENT\n\n" +
        "1. Show Account Name\n" +
        "2. Change PIN\n" +
        "3. Back\n\n" +
        "Enter Option:"
    );

    switch (choice) {

        case "1":
            alert("Account Name: ZAAD USER");
            break;

        case "2":

            let oldPin = prompt("Enter Current PIN:");

            if (oldPin === null) return;

            let savedPin = localStorage.getItem("zaadPIN") || "1234";

            if (oldPin !== savedPin) {
                alert("Incorrect PIN!");
                return;
            }

            let newPin = prompt("Enter New 4-Digit PIN:");

            if (newPin === null) return;

            if (!/^\d{4}$/.test(newPin)) {
                alert("PIN must contain exactly 4 digits!");
                return;
            }

            localStorage.setItem("zaadPIN", newPin);

            alert("PIN Changed Successfully!");
            break;

        case "3":
            alert("Returning to Main Menu");
            break;

        default:
            alert("Invalid Option!");
    }
}


// OTHER OPTIONS
function otherOptions(option) {

    switch (option) {

        case "6":
            generateEVoucher();
            break;

        case "7":
            accountManagement();
            break;

       case "8":

    let bankChoice = prompt(
        "DAHABSHIIL BANK\n\n" +
        "1. Account Information\n" +
        "2. Bank Services\n" +
        "3. Back\n\n" +
        "Enter Option:"
    );

    switch (bankChoice) {
        case "1":
            alert("DAHABSHIIL BANK\nAccount: Demo Account\nStatus: Active");
            break;

        case "2":
            alert("Available Services:\n1. Savings\n2. Account Support");
            break;

        case "3":
            alert("Returning to Main Menu");
            break;

        default:
            alert("Invalid Option!");
    }

    break;


case "9":

    let taajChoice = prompt(
        "TAAJ SERVICES\n\n" +
        "1. About TAAJ\n" +
        "2. Transfer Information\n" +
        "3. Back\n\n" +
        "Enter Option:"
    );

    switch (taajChoice) {
        case "1":
            alert("TAAJ - Demo Money Transfer Service");
            break;

        case "2":
            alert("This is a demonstration only. No real transfers are made.");
            break;

        case "3":
            alert("Returning to Main Menu");
            break;

        default:
            alert("Invalid Option!");
    }

    break;
    default:
        alert("invalid option!")
}
}

// MAIN SEND BUTTON
sendBtn.addEventListener("click", function() {

    const option = userInput.value.trim();

    if (option === "1") {

        showBalance();

    } else if (option === "2") {

        sendMoney();

    } else if (option === "3") {

        withdrawCash();

    } else if (option === "4") {

        payBill();

    } else if (option === "5") {

        showTransactions();

    } else {

        otherOptions(option);

    }

    userInput.value = "";

});

// CANCEL BUTTON
cancelBtn.addEventListener("click", function() {

    userInput.value = "";

});

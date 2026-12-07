
// ==========================================
// FINTRACK - INCOME & EXPENSE TRACKER
// ==========================================


// 1. GET HTML ELEMENTS

const transactionForm = document.getElementById("transaction-form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("total-income");
const expenseElement = document.getElementById("total-expenses");

const transactionList = document.getElementById("transaction-list");

const errorMessage = document.getElementById("error-message");

const searchInput = document.getElementById("search-transaction");
const filterInput = document.getElementById("filter-type");

const themeToggle = document.getElementById("theme-toggle");


// 2. STORE TRANSACTIONS

let transactions = [];


// Load previously saved transactions
try {
    const savedTransactions = JSON.parse(
        localStorage.getItem("fintrack-transactions")
    );

    if (Array.isArray(savedTransactions)) {
        transactions = savedTransactions.filter(item =>
            item &&
            typeof item.id === "number" &&
            typeof item.description === "string" &&
            typeof item.amount === "number" &&
            Number.isFinite(item.amount) &&
            item.amount > 0 &&
            ["income", "expense"].includes(item.type) &&
            typeof item.category === "string" &&
            typeof item.date === "string"
        );
    }

} catch (error) {
    console.error("Unable to load saved transactions:", error);
}


// 3. FORMAT CURRENCY

const formatCurrency = (amount) => {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    }).format(amount);

};


// 4. SET TODAY'S DATE

dateInput.value = new Date().toLocaleDateString("en-CA");


// 5. SAVE DATA TO LOCAL STORAGE

const saveTransactions = () => {

    localStorage.setItem(
        "fintrack-transactions",
        JSON.stringify(transactions)
    );

};


// 6. CALCULATE SUMMARY

const updateSummary = () => {

    const totalIncome = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const totalExpenses = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const balance = totalIncome - totalExpenses;

    balanceElement.textContent = formatCurrency(balance);

    incomeElement.textContent = formatCurrency(totalIncome);

    expenseElement.textContent = formatCurrency(totalExpenses);

};


// 7. DISPLAY TRANSACTIONS

const displayTransactions = () => {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedFilter = filterInput.value;

    const filteredTransactions = transactions.filter(item => {

        const matchesSearch =
            item.description.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText);

        const matchesType =
            selectedFilter === "all" ||
            item.type === selectedFilter;

        return matchesSearch && matchesType;

    });

    // Clear previous content
    transactionList.innerHTML = "";

    // Empty state
    if (filteredTransactions.length === 0) {

        const emptyState = document.createElement("div");

        emptyState.className = "empty-state";

        emptyState.innerHTML = `
            <div class="empty-icon">
                <i class="fa-solid fa-receipt"></i>
            </div>
            <h3>${transactions.length === 0 ? "No transactions yet" : "No matching transactions"}</h3>
            <p>${transactions.length === 0 ? "Your transactions will appear here once you add them." : "Try another search or filter."}</p>
        `;

        transactionList.appendChild(emptyState);

        return;

    }


    // Display each transaction
    filteredTransactions
        .slice()
        .sort((a, b) => b.id - a.id)
        .forEach(item => {

            const transactionItem = document.createElement("div");

            transactionItem.className = "transaction-item";

            const isIncome = item.type === "income";

            const icon = isIncome
                ? "fa-arrow-down"
                : "fa-arrow-up";

            const sign = isIncome ? "+" : "-";

            const formattedDate = new Date(
                item.date + "T00:00:00"
            ).toLocaleDateString("en-IN");

            transactionItem.innerHTML = `

                <div class="transaction-info">

                    <div class="transaction-icon ${item.type}">
                        <i class="fa-solid ${icon}"></i>
                    </div>

                    <div>
                        <h4>${escapeHTML(item.description)}</h4>
                        <p>${escapeHTML(item.category)}</p>
                    </div>

                </div>

                <span class="transaction-date">
                    ${formattedDate}
                </span>

                <span class="transaction-amount ${item.type}">
                    ${sign}${formatCurrency(item.amount)}
                </span>

                <button
                    class="delete-btn"
                    data-id="${item.id}"
                    type="button"
                    aria-label="Delete ${escapeHTML(item.description)}"
                    title="Delete transaction"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            `;

            transactionList.appendChild(transactionItem);

        });

};


// 8. PREVENT HTML INJECTION IN TEXT

const escapeHTML = (value) => {

    return value.replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

};


// 9. ADD NEW TRANSACTION

transactionForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const description = descriptionInput.value.trim();

    const amount = Number(amountInput.value);

    const type = typeInput.value;

    const category = categoryInput.value;

    const date = dateInput.value;


    // Input validation

    if (!description || !amountInput.value || !type || !category || !date) {

        errorMessage.textContent = "Please fill in all fields.";

        return;

    }

    if (!Number.isFinite(amount) || amount <= 0) {

        errorMessage.textContent = "Amount must be a positive number.";

        return;

    }

    if (amount > 999999999999) {

        errorMessage.textContent = "Please enter a smaller amount.";

        return;

    }

    if (!["income", "expense"].includes(type)) {

        errorMessage.textContent = "Please select a valid transaction type.";

        return;

    }

    if (date > new Date().toLocaleDateString("en-CA")) {

        errorMessage.textContent = "Future dates are not allowed.";

        return;

    }


    // Create transaction object

    const transaction = {

        id: Date.now(),

        description,

        amount,

        type,

        category,

        date

    };


    // Add to array

    transactions.push(transaction);


    // Save and update

    saveTransactions();

    updateSummary();

    displayTransactions();


    // Reset form

    transactionForm.reset();

    dateInput.value = new Date().toLocaleDateString("en-CA");

    errorMessage.textContent = "";

});


// 10. DELETE TRANSACTION

transactionList.addEventListener("click", (event) => {

    const deleteButton = event.target.closest(".delete-btn");

    if (!deleteButton) return;

    const transactionId = Number(deleteButton.dataset.id);

    transactions = transactions.filter(
        item => item.id !== transactionId
    );

    saveTransactions();

    updateSummary();

    displayTransactions();

});


// 11. SEARCH TRANSACTIONS

searchInput.addEventListener("input", () => {

    displayTransactions();

});


// 12. FILTER TRANSACTIONS

filterInput.addEventListener("change", () => {

    displayTransactions();

});


// 13. DARK MODE

const savedTheme = localStorage.getItem("fintrack-theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

}

const updateThemeIcon = () => {

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';

};

updateThemeIcon();


themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const currentTheme = document.body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    localStorage.setItem("fintrack-theme", currentTheme);

    updateThemeIcon();

});


// 14. INITIAL PAGE LOAD

updateSummary();

displayTransactions();

console.log("FinTrack application loaded successfully!");

// Get Monthly and Yearly buttons
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

// Get all prices and billing labels
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// Function to change prices
function setPeriod(period) {

    // Change all prices
    prices.forEach(function(price) {
        price.textContent = price.dataset[period];
    });

    // Change billing labels
    units.forEach(function(unit) {
        if (period === "monthly") {
            unit.textContent = "per month";
        } else {
            unit.textContent = "per year";
        }
    });

    // Change active button
    monthlyButton.classList.toggle(
        "active", period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active", period === "yearly"
    );

    // Update accessibility status
    monthlyButton.setAttribute(
        "aria-pressed", period === "monthly"
    );

    yearlyButton.setAttribute(
        "aria-pressed", period === "yearly"
    );
}

// Monthly button click
monthlyButton.addEventListener("click", function() {
    setPeriod("monthly");
});

// Yearly button click
yearlyButton.addEventListener("click", function() {
    setPeriod("yearly");
});

// Set default price
setPeriod("monthly");

const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

const prices = document.querySelectorAll(".amount");
const units = document.querySelectorAll(".unit");

function setPeriod(period) {

    prices.forEach(function(price) {
        price.textContent = price.dataset[period];
    });

    units.forEach(function(unit) {
        unit.textContent = period === "monthly"
            ? "/ month"
            : "/ year";
    });

    monthlyBtn.classList.toggle(
        "active",
        period === "monthly"
    );

    yearlyBtn.classList.toggle(
        "active",
        period === "yearly"
    );

    monthlyBtn.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyBtn.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );
}

monthlyBtn.addEventListener("click", function() {
    setPeriod("monthly");
});

yearlyBtn.addEventListener("click", function() {
    setPeriod("yearly");
});

setPeriod("monthly");

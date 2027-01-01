// Checks if a given user is eligible for a senior discount
// Expected: eligible if age >= 65 OR (age >= 60 AND isRetired is true)

function checkDiscountEligibility(age, isRetired) {
    let eligible = false;

    // Logical bug: uses && instead of || between the two conditions
    if (age >= 65 && (age >= 60 && isRetired)) {
        eligible = true;
    }

    if (eligible) {
        return "Eligible for discount";
    } else {
        return "Not eligible for discount";
    }
}

console.log(checkDiscountEligibility(70, false));
console.log(checkDiscountEligibility(62, true));

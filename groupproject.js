function createBadge(name, role) {
    return {
        name: name,
        role: role,
    };
}

// Usage
console.log(createBadge("Alice", "Developer"));

function calculateCost(numberOfPeople, costPerPerson) {
    // Calculate the base total cost
    const baseTotal = numberOfPeople * costPerPerson;

    // Apply 10% discount if the number of people exceeds 100
    if (numberOfPeople > 100) {
        return baseTotal * 0.9; // 10% discount means paying 90% of the original price
    }

    return baseTotal;
}

// Example usage:
console.log(calculateCost(50, 10)); // 500 (no discount)
console.log(calculateCost(150, 10)); // 1350 (10% discount applied)

function validateEmail(email) {
    // Check if email contains '@' and '.'
    return email.includes('@') && email.includes('.');
}

console.log(validateEmail("alice@example.com"));

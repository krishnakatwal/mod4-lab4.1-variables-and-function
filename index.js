//Task 1: Flexible String Manipulation with Functions

function formatFullName(firstName, lastName) {
  return `${lastName}, ${firstName}`;
}

console.log(formatFullName("sapana", "katwal"));
console.log(formatFullName("krishna", "katwal"));
console.log(formatFullName("", "katwal"));

function formatFullName(firstName, lastName) {
  if (!firstName || !lastName) {
    return "Invalid name input";
  }

  const capitalizedFirst =
    firstName.charAt(0).toUpperCase() + firstName.slice(1);
  const capitalizedLast = lastName.charAt(0).toUpperCase() + lastName.slice(1);

  return `${capitalizedLast}, ${capitalizedFirst}`;
}

// Task 2: Mathematical Operations with Multiple Parameters

function calculateTotalCost(price, quantity, taxRate) {
  if (
    typeof price !== "number" ||
    isNaN(price) ||
    typeof quantity !== "number" ||
    isNaN(quantity) ||
    typeof taxRate != "number" ||
    isNaN(taxRate)
  ) {
    return "Invalid Input";
  } else {
    let totalCost = price * quantity * (1 + taxRate);
    return totalCost;
  }
}
console.log(calculateTotalCost(1, 2, 0));
console.log(calculateTotalCost(10, 2, 0.05));
console.log(calculateTotalCost(10, 2, -1));

// Task 3: Functions with Conditional Logic

function checkEligibility(age, isEmployed) {
  if (age > 18) {
    if (isEmployed) {
      return "The person is Eligible";
    } else {
      return "The person is conditionally Eligibel";
    }
  } else {
    return "The person is not Eligibel";
  }
}
console.log(checkEligibility(25, true));
console.log(`${checkEligibility(25, false)}`);
console.log(`${checkEligibility(18, true)}`);
console.log(`${checkEligibility(16, false)}`);

// Task 4: Refactoring for Reusability

function calculateTotalCost1(price, quantity, taxRate, discount = 0) {
  if (
    typeof price !== "number" ||
    isNaN(price) ||
    typeof quantity !== "number" ||
    isNaN(quantity) ||
    typeof taxRate != "number" ||
    isNaN(taxRate)
  ) {
    return "Invalid Input";
  }
  if (discount > 0) {
    TotalCost = (price * quantity - discount) * (1 + taxRate);
    return TotalCost;
  } else {
    TotalCost = price * quantity * 1 + taxRate;
  }
}
console.log(calculateTotalCost1(5, 7, 3, 2));

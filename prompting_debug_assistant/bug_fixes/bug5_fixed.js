// Sorts an array of numbers and returns the sum of the two smallest

function sumTwoSmallest(numbers) {
    if (numbers.length < 2) {
        return 0;
    }

    // Numeric sort on a copy, so the input array is not changed
    const sorted = [...numbers].sort((a, b) => a - b);

    let first = sorted[0];
    let second = sorted[1];
    return first + second;
}

const data = [19, 5, 42, 2, 77];
console.log("Expected: 7, Got:", sumTwoSmallest(data));

// Sorts an array of numbers and returns the sum of the two smallest

function sumTwoSmallest(numbers) {
    if (numbers.length < 2) {
        return 0;
    }

    // Bug: .sort() without a compare function sorts numbers as strings
    numbers.sort();

    let first = numbers[0];
    let second = numbers[1];
    return first + second;
}

const data = [19, 5, 42, 2, 77];
console.log("Expected: 7, Got:", sumTwoSmallest(data));

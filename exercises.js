// export makes this function available by name to exercises.test.js.
// text is the input. When a test calls capitalize("hello"), text is "hello".
export function capitalize(text) {
    // The brackets pull the string apart. first gets "h".
    // ...rest gathers the remaining characters into ["e", "l", "l", "o"].
    // The = "" gives first a safe default when the input is an empty string.
    const [first = "", ...rest] = text;

    // toUpperCase() changes "h" to "H". join("") puts the rest back together
    // without separators, producing "ello". The + joins "H" and "ello".
    return first.toUpperCase() + rest.join("");
}

export function reverseString(text) {
    // Start with "abc!" and read these three calls from left to right.
    // Array.from() makes ["a", "b", "c", "!"] so we can rearrange the items.
    // reverse() puts the array items in the opposite order.
    // join("") turns ["!", "c", "b", "a"] back into one string, "!cba".
    return Array.from(text).reverse().join("");
}

// This object keeps the four calculator operations together.
// A function inside an object is called a method. The tests reach each
// method by name, for example calculator.add(2, 3).
export const calculator = {
    add(a, b) {
        // a and b are the two numbers passed in. With 2 and 3, return 5.
        return a + b;
    },
    subtract(a, b) {
        // Subtract the second number from the first. 2 - 5 gives -3.
        return a - b;
    },
    divide(a, b) {
        // Divide the first number into groups of the second size.
        // For 8 / 2, there are four groups of two, so the answer is 4.
        return a / b;
    },
    multiply(a, b) {
        // 3 times 4 gives 12.
        return a * b;
    },
};

export function caesarCipher(text, shift) {
    // Keep a separate alphabet for each case. If an input letter is
    // uppercase, its replacement will come from the uppercase alphabet.
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    // % gives the remainder after division. There are 26 letters, so
    // 29 % 26 is 3. A full trip around the alphabet leaves a letter in place.
    // JavaScript gives -1 % 26 as -1. Adding 26 and taking % 26 again
    // turns that into 25, which lands in the same place as one step backward.
    const step = ((shift % 26) + 26) % 26;

    // Array.from walks through the input one character at a time.
    // The arrow function decides what character to put into the new array.
    return Array.from(text, (character) => {
        // The ? and : choose between two values. Use upper if it contains
        // this character. Otherwise, try to find the character in lower.
        const alphabet = upper.includes(character) ? upper : lower;

        // indexOf gives the character's position, starting at 0.
        // A space, comma, or digit is missing from both alphabets, so its
        // position is -1. Return that character unchanged and move to the next.
        const oldIndex = alphabet.indexOf(character);
        if (oldIndex === -1) return character;

        // For "x" with a shift of 3, the old index is 23. Adding 3 gives 26.
        // 26 % 26 is 0, so we wrap to alphabet[0], which is "a".
        return alphabet[(oldIndex + step) % 26];
        // After every character has been processed, join("") makes one string.
    }).join("");
}

export function analyzeArray(numbers) {
    // This exercise uses a list with at least one number.
    // Start the total at 0. Start min and max at the first real value.
    // If the list is [-3, -2], starting max at 0 would give the wrong answer
    // because 0 is greater than both values and never appeared in the list.
    let total = 0;
    let min = numbers[0];
    let max = numbers[0];

    // for...of visits each number in order. At each visit, update the
    // three values we're keeping track of as we move through the list.
    for (const number of numbers) {
        // += means "add this number to total and save the new total."
        total += number;

        // Compare this number with the smallest and largest values seen so far.
        min = Math.min(min, number);
        max = Math.max(max, number);
    }

    // For [1, 8, 3, 4, 2, 6], total is 24 and numbers.length is 6.
    // Divide 24 by 6 to get the average. Return all four answers in one object
    // so the caller can read the fields by name, such as result.average.
    return {
        average: total / numbers.length,
        min,
        max,
        length: numbers.length,
    };
}
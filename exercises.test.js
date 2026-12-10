// Import three tools from Jest:
// describe() puts related tests under one heading in the terminal.
// test() gives one check a name and tells Jest what code to run for it.
// expect() takes the actual answer so we can compare it with the expected one.
import { describe, expect, test } from "@jest/globals";

// "./" means "look in the same folder as this test file."
// The names in braces must match the names exported from exercises.js.
// When a test calls capitalize(), for example, it runs the function from that file.
import {
    capitalize,
    reverseString,
    calculator,
    caesarCipher,
    analyzeArray,
} from "./exercises.js";

// The arrow function after "capitalize" holds the tests for this group.
// If one of them fails, Jest reports the group name and the individual test name.
describe("capitalize", () => {
    test("capitalizes the first character", () => {
        // JavaScript runs capitalize("hello") first.
        // expect() receives whatever the function returns.
        // toBe("Hello") checks that the returned string matches "Hello" exactly.
        expect(capitalize("hello")).toBe("Hello");
    });

    test("preserves the remaining letters as typed", () => {
        // Only the first h should change. The E, L, L, and o should stay as typed.
        // This catches a function that turns the whole word into "HELLO".
        expect(capitalize("hELLo")).toBe("HELLo");
    });

    test("handles an empty string", () => {
        // An empty string has no first letter. Expect another empty string.
        // This catches code that tries to uppercase a letter that isn't there.
        expect(capitalize("")).toBe("");
    });
});

describe("reverseString", () => {
    test("returns the characters in reverse order", () => {
        // The last character becomes the first, and the first becomes the last.
        // The original h-e-l-l-o becomes o-l-l-e-h.
        expect(reverseString("hello")).toBe("olleh");
    });

    test("reverses punctuation along with the letters", () => {
        // The ! starts at the end of the input, so it should come out first.
        // reverseString moves every character, including punctuation.
        expect(reverseString("abc!")).toBe("!cba");
    });
});

describe("calculator", () => {
    // calculator is an object that holds four functions.
    // A function attached to an object is called a method.
    // calculator.add(2, 3) runs the add method with 2 and 3 as its inputs.
    test("adds two numbers", () => {
        // Adding the inputs should produce the number 5.
        expect(calculator.add(2, 3)).toBe(5);
    });

    test("subtracts the second number from the first", () => {
        // Argument order matters. 2 minus 5 is -3. If the method reverses
        // those inputs, it will return 3 and this test will catch it.
        expect(calculator.subtract(2, 5)).toBe(-3);
    });

    test("divides the first number by the second", () => {
        // 8 is the number being divided. 2 is what we divide it by.
        // 8 / 2 gives 4. Switching the inputs would give 0.25.
        expect(calculator.divide(8, 2)).toBe(4);
    });

    test("multiplies two numbers", () => {
        // Three groups of four make 12.
        expect(calculator.multiply(3, 4)).toBe(12);
    });
});

describe("caesarCipher", () => {
    // The second argument is the shift: the number of steps each letter moves.
    // These tests call the public caesarCipher() function and check the result
    // a caller actually receives. We can change its internal steps later.

    test("wraps past z to the beginning of the alphabet", () => {
        // Starting at x, count three moves: y, z, then a.
        // Do the same for y and z, and the completed result is "abc".
        expect(caesarCipher("xyz", 3)).toBe("abc");
    });

    test("preserves uppercase and lowercase", () => {
        // Uppercase H shifts to uppercase K. Lowercase e shifts to lowercase h.
        // The result should keep the uppercase and lowercase pattern of "HeLLo".
        expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
    });

    test("leaves punctuation, spaces, and digits alone", () => {
        // Shift the letters. Copy the comma, spaces, exclamation mark, and digits
        // into the result exactly where they appeared in the input.
        expect(caesarCipher("Hello, World! 123", 3)).toBe("Khoor, Zruog! 123");
    });

    test("wraps backward with a negative shift", () => {
        // A shift of -1 means one step backward. Before a comes z.
        // b moves back to a, and c moves back to b, giving "zab".
        expect(caesarCipher("abc", -1)).toBe("zab");
    });

    test("handles a shift larger than the alphabet", () => {
        // A shift of 26 goes all the way around and lands on the same letter.
        // A shift of 29 is one full turn plus 3 more steps, so a becomes d.
        expect(caesarCipher("abc", 29)).toBe("def");
    });
});

describe("analyzeArray", () => {
    test("returns the average, minimum, maximum, and length", () => {
        // The six input numbers add up to 24. Divide 24 by 6 to get 4.
        // The smallest number is 1, the largest is 8, and there are 6 entries.
        // toEqual compares the fields inside the returned object with these fields.
        expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
            average: 4,
            min: 1,
            max: 8,
            length: 6,
        });
    });

    test("handles negative numbers and a fractional average", () => {
        // -3 + -2 is -5. Divide by 2 to get -2.5.
        // This catches an implementation that rounds the average or starts
        // the maximum at 0, which never appears in this list.
        expect(analyzeArray([-3, -2])).toEqual({
            average: -2.5,
            min: -3,
            max: -2,
            length: 2,
        });
    });
});
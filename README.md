# Project 13 · Odin Testing Practice

This project teaches you how to write a test before you write the code that passes it. A **unit test** gives a small piece of code a known input and checks its answer. In this project, that means asking a function to capitalize a word, reverse text, calculate a number, shift letters, or summarize a list. [The Odin Project assignment](https://www.theodinproject.com/lessons/node-path-javascript-testing-practice)

## Visual walkthrough

```mermaid
flowchart LR
  A["Test asks capitalize for hello"] --> B["Stub returns undefined"]
  B --> C["Jest expects Hello and reports a failure"]
  C --> D["Implement capitalize, then rerun"]
  D --> E["Function returns Hello and Jest passes"]
```

**How to read it.** Start with the test’s expected answer, then follow what the function returns before and after it’s implemented.

Follow the `capitalize` test from its first failure to a passing result. [Open the project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-testing-practice.md)

## Start here

This project uses a small Jest and Babel setup based on the Testing Basics exercise. Jest runs the checks in your terminal, and Babel handles this project’s `import` and `export` syntax. The Webpack starter is for browser apps with a preview and build step.

Use a terminal with Node.js and npm installed. If you already cloned the repo, enter its folder and start with the `pwd` check. If you’re downloading a fresh copy, open a terminal in the folder where you want to keep it and run these two commands.

~~~bash
# Download the project. Expect a new folder named odin-testing-practice.
git clone https://github.com/Gregwrightbjj/odin-testing-practice.git

# Enter the folder that contains package.json and the test files.
cd odin-testing-practice
~~~

**What these commands do.** Git downloads the repository and its history into `odin-testing-practice`. The folder changes put the following project commands inside the clone.

~~~bash
# Confirm the current path ends in odin-testing-practice.
pwd

# Install the exact versions in package-lock.json. Expect node_modules/ to appear.
npm ci

# Run the complete suite with Jest. Expect 1 test suite and 16 tests to pass.
npm test

# Run only the cipher group. Expect 5 passed and 11 skipped by the filter.
npm test -- -t caesarCipher
~~~

**What these commands do.** npm installs the versions recorded in the lockfile into node_modules. Jest runs the selected tests and reports which checks passed or failed. The printed path confirms which folder the following commands use.

`npm test` reads the `test` shortcut in `package.json` and runs **Jest**, the tool that finds and runs the tests. A **test suite** here is one test file. The filtered command passes `-t caesarCipher` to Jest and runs only the group whose name matches. The other tests are skipped for that run. Running the full command again checks all 16.

**Babel** helps Jest read the project’s `import` and `export` syntax during testing. This project runs in the terminal, so the setup needs Jest and Babel. Webpack is the tool used in other projects to bundle files for a browser.

## Follow one test from failure to success

Here is the first check in `exercises.test.js`.

~~~javascript
test("capitalizes the first character", () => {
  // Call the function with "hello". Check that it returns exactly "Hello".
  expect(capitalize("hello")).toBe("Hello");
});
~~~

**What this code does.** Jest calls capitalize with hello and compares what it returns with Hello. This checks the function through its public input and output.

The first time through, the function was a **stub**, a temporary stand-in that returned `undefined`. That result means the function had no answer to give the caller yet. Jest ran the test and showed both values.

~~~text
Input: "hello" → temporary function returns undefined → test fails
Input: "hello" → finished function returns "Hello"    → test passes
~~~

**How to read it.** Both rows use the same input and check for the same answer. The top row shows **Expected: "Hello"** and **Received: undefined**. The bottom row shows what happens after the function capitalizes the first character and leaves the other characters as typed. If you tidy the passing code, run the same test again to check that it still works. That cycle is called **test-driven development**, or **TDD**.

**What you just did.** You asked Jest the same question before and after writing the function. First it expected `Hello` and got `undefined`. After you added the behavior, it got `Hello`. The changed result shows exactly what your fix supplied.

**Why Odin tests the public function.** Call `caesarCipher("xyz", 3)` and expect `abc`. That tests the job the rest of the program cares about, including wrapping past the end of the alphabet. The function can use a private helper to shift a letter. A public test can still pass if you change how that helper works, as long as the returned answer stays right. The separate cases for capital letters and punctuation test two more promises callers rely on.

```mermaid
flowchart LR
  X["Start · x"] -->|step 1| Y["y"]
  Y -->|step 2| Z["z"]
  Z -->|step 3 · wrap to the start| A["a"]
```

**How to read it.** Start at `x` and count three arrows. The third goes from `z` back to `a`. Apply the same shift starting at `y` and `z`, and the three output letters are `"abc"`.

## What the 16 tests cover

| Exercise | Tests | What to look for |
| --- | ---: | --- |
| `capitalize` | 3 | `"hELLo"` becomes `"HELLo"`, and an empty string stays empty. |
| `reverseString` | 2 | `"abc!"` becomes `"!cba"` because every character moves. |
| `calculator` | 4 | The four methods add, subtract, divide, and multiply. Argument order matters. `subtract(2, 5)` gives `-3`. |
| `caesarCipher` | 5 | A shift of 3 turns `"xyz"` into `"abc"`. The tests also check uppercase and lowercase, punctuation and digits, backward shifts, and shifts over 26. |
| `analyzeArray` | 2 | The list `[1, 8, 3, 4, 2, 6]` adds up to 24, so the average is 24 ÷ 6 = 4. It also returns the minimum 1, maximum 8, and length 6. |

`toBe()` checks an exact value such as `"Hello"`. The array exercise returns an object with four fields. Its test uses `toEqual()` to compare what’s inside that object.

**Follow one example.** Read `expect(capitalize("hello")).toBe("Hello")` from the inside out. Jest first runs `capitalize("hello")` and gets back its value. Then `toBe` compares that value with `Hello`. If the report says **Received: undefined**, Jest reached the function and got no returned value. Follow the function to its `return` next.

## If you get stuck

| What you see | What it means | What to check first |
| --- | --- | --- |
| `capitalize` gets `undefined` when Jest expects `Hello`. | Jest reached the function, but the function did not give back the expected value. | Check its `return`. Run the same case again so you can compare the answer before and after. |
| Some tests are marked skipped after a filtered run. | A filter chooses which cases Jest runs. | Use the full-suite command in the guide to check all 16 cases together. |

**How to read it.** Read the test name and the expected and received values. They tell you the question Jest asked and the answer your function gave.

## Which file do I open?

| File | What it does |
| --- | --- |
| `exercises.js` | Holds the code for all five exercises. Open it to see how an answer is calculated. |
| `exercises.test.js` | Holds the inputs and expected results. Start here when Jest reports a failing test. |
| `babel.config.js` | Tells Babel to target the Node.js version running the tests. |
| `package.json` | Names the project, lists the testing tools, and defines the `test` shortcut. |
| `package-lock.json` | Records the exact package versions so another person can repeat the install. |
| `.gitignore` | Tells Git to skip generated folders such as `node_modules/`. npm can recreate that folder. |

If Jest reports **Expected** and **Received**, look at the test name and follow the input through the corresponding function. If Jest says it found no tests, confirm the terminal is in this repo and `exercises.test.js` is saved. If Jest stops on an `import` line, check that `package.json` declares `"type": "module"`, `babel.config.js` is beside it, and the dependencies installed successfully.

## What you just did

You wrote your own expected answers and let Jest check them. The early `capitalize("hello")` test caught an unfinished function. The same test later received `Hello` and passed. The cipher check for `xyz → abc` also caught whether the code wraps around the end of the alphabet.

## Bug 1 - bug1.py
**AI Diagnosis**: Off-by-one error in calculating `start_index`. Writing `len(items) - n + 1` skips the first element of the intended slice, returning only `n - 1` items instead of `n`.
**Suggested Fix**: Change `start_index = len(items) - n + 1` to `start_index = len(items) - n` (or simply return `items[-n:]`).
**Alternative Fixes Tested**: Tested both `start_index = len(items) - n` and Python slicing `items[-n:]` (with the `if n <= 0: return []` guard).
**Result**: Fix works as expected. Both return `[30, 40, 50]` for `sample = [10, 20, 30, 40, 50]` and `n = 3`.

## Bug 2 - bug2.js
**AI Diagnosis**: Logical operator error in the `if` condition. Using `&&` instead of `||` requires a user to satisfy both `age >= 65` and `(age >= 60 && isRetired)`, which wrongly excludes non-retired users aged 65+ and retired users aged 60–64.
**Suggested Fix**: Change `if (age >= 65 && (age >= 60 && isRetired))` to `if (age >= 65 || (age >= 60 && isRetired))`.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected. Both `(70, false)` and `(62, true)` now return `"Eligible for discount"`.

## Bug 3 - bug3.py
**AI Diagnosis**: Runtime exception (`ZeroDivisionError`). When `grades` is an empty list (`[]`), `len(grades)` is `0`, causing `total / len(grades)` to crash at runtime.
**Suggested Fix**: Add a guard clause at the beginning of `calculate_average`: `if not grades: return 0`.
**Alternative Fixes Tested**: Tested `try/except ZeroDivisionError` vs. an explicit `if len(grades) == 0: return 0` check. The explicit check is cleaner and easier to read.
**Result**: Fix works as expected. Empty lists safely return `0` without crashing, while `[85, 90, 78]` returns `84.33`.

## Bug 4 - bug4.cpp
**AI Diagnosis**: Syntax error. Missing semicolon (`;`) at the end of the statement `maxVal = nums[i]` inside the `if` block, which prevents the C++ code from compiling.
**Suggested Fix**: Add a semicolon at the end of the line: `maxVal = nums[i];`.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected. The program compiles cleanly with `g++` and outputs `Max value: 9`.

## Bug 5 - bug5.js
**AI Diagnosis**: Misuse of the built-in `Array.prototype.sort()` method. Without a compare function, JavaScript converts numbers to strings and sorts them lexicographically (e.g., `"19"` comes before `"2"`), leading to the wrong two smallest numbers being summed.
**Suggested Fix**: Pass a numeric comparator function to `sort()`: `numbers.sort((a, b) => a - b);`.
**Alternative Fixes Tested**: Used `[...numbers].sort((a, b) => a - b)` to avoid mutating the original input array.
**Result**: Fix works as expected. For `[19, 5, 42, 2, 77]`, the sum of the two smallest numbers is now `7`.

## Bug 1 - bug1.py
**Intended Behavior**: Return the last `n` items of a list.
**Issue Type**: Off-by-one error.
**Notes**: `start_index` is calculated as `len(items) - n + 1`, which skips the first element of the expected slice and returns only `n - 1` items.

## Bug 2 - bug2.js
**Intended Behavior**: Determine if a user qualifies for a senior discount if they are 65 or older, OR if they are at least 60 and retired.
**Issue Type**: Logical error.
**Notes**: The `if` condition uses `&&` instead of `||`, causing anyone aged 65+ who is not retired to be marked ineligible.

## Bug 3 - bug3.py
**Intended Behavior**: Calculate and return the average of a list of numeric grades, safely handling empty lists.
**Issue Type**: Runtime exception.
**Notes**: Raises a `ZeroDivisionError` when an empty list is passed because there is no check for `len(grades) == 0` before division.

## Bug 4 - bug4.py
**Intended Behavior**: Find and return the maximum integer in a list.
**Issue Type**: Syntax error.
**Notes**: Missing a colon (`:`) at the end of the `if nums[i] > max_val` statement, preventing the script from running.

## Bug 5 - bug5.js
**Intended Behavior**: Sort an array of numbers in ascending order and return the sum of the two smallest numbers.
**Issue Type**: Misuse of data types or libraries.
**Notes**: Calling JavaScript's `Array.prototype.sort()` without a comparator function sorts elements alphabetically as strings (e.g., `"19"` comes before `"2"`), producing an incorrect sum.

## Bug 6 - bug6.cpp
**Intended Behavior**: Find and return the maximum integer in a vector.
**Issue Type**: Syntax error.
**Notes**: Missing a semicolon (`;`) after `maxVal = nums[i]`, preventing compilation.

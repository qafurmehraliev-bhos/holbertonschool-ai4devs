# Bug Reports

## Bug Report - bug1.py
- **File Name**: `bug1.py`
- **Summary**: The function returns `n - 1` items instead of the last `n`.
- **Root Cause**: Off-by-one error in `start_index = len(items) - n + 1`.
- **Resolution**:
  - AI suggestion: `start_index = len(items) - n`.
  - Manual edit: `start_index = max(0, len(items) - n)` to handle `n` larger than the list.
- **Lesson Learned**: Test boundary values such as `n == len(items)` and `n > len(items)`.

## Bug Report - bug2.js
- **File Name**: `bug2.js`
- **Summary**: Eligible users are rejected for the senior discount.
- **Root Cause**: `&&` was used instead of `||` between the two conditions.
- **Resolution**:
  - AI suggestion: `age >= 65 || (age >= 60 && isRetired)`.
  - Manual edit: none.
- **Lesson Learned**: Test each branch of a condition separately.

## Bug Report - bug3.py
- **File Name**: `bug3.py`
- **Summary**: An empty list crashes the program with `ZeroDivisionError`.
- **Root Cause**: The total was divided by `len(grades)` without checking for zero.
- **Resolution**:
  - AI suggestion: add `if not grades: return 0`.
  - Manual edit: none.
- **Lesson Learned**: Always handle empty input before dividing.

## Bug Report - bug4.py
- **File Name**: `bug4.py`
- **Summary**: The script does not run because of a `SyntaxError`.
- **Root Cause**: A colon was missing after `if nums[i] > max_val`.
- **Resolution**:
  - AI suggestion: `if nums[i] > max_val:`.
  - Manual edit: none.
- **Lesson Learned**: Run a syntax check or linter before testing logic.

## Bug Report - bug5.js
- **File Name**: `bug5.js`
- **Summary**: The sum of the two smallest numbers is wrong.
- **Root Cause**: `sort()` without a comparator compares numbers as strings.
- **Resolution**:
  - AI suggestion: `[...numbers].sort((a, b) => a - b)`, which also keeps the input unchanged.
  - Manual edit: none.
- **Lesson Learned**: Pass a comparator when sorting numbers in JavaScript.

## Bug Report - bug6.cpp
- **File Name**: `bug6.cpp`
- **Summary**: The program does not compile.
- **Root Cause**: A semicolon was missing after `maxVal = nums[i]`.
- **Resolution**:
  - AI suggestion: `maxVal = nums[i];`.
  - Manual edit: none.
- **Lesson Learned**: Read the first compiler error and check the line it points to.

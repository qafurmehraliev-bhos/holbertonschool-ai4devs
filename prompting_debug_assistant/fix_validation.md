# Fix Validation

## Bug 1 - bug1_fixed.py

### Test 1
- **Input**: [1,2,3,4,5], n=3
- **Expected Output**: [3,4,5]
- **Actual Output**: [3,4,5] ✅

### Test 2
- **Input**: [1,2,3], n=3
- **Expected Output**: [1,2,3]
- **Actual Output**: [1,2,3] ✅

### Test 3
- **Input**: [1,2,3], n=7
- **Expected Output**: [1,2,3]
- **Actual Output**: [1,2,3] ✅

### Test 4
- **Input**: [1,2,3], n=0
- **Expected Output**: []
- **Actual Output**: [] ✅

**Manual Tweaks**: Added max(0, ...) beyond the AI suggestion, because n larger than the list gave a negative index and duplicated items.

## Bug 2 - bug2_fixed.js

### Test 1
- **Input**: age=70, isRetired=false
- **Expected Output**: Eligible for discount
- **Actual Output**: Eligible for discount ✅

### Test 2
- **Input**: age=62, isRetired=true
- **Expected Output**: Eligible for discount
- **Actual Output**: Eligible for discount ✅

### Test 3
- **Input**: age=62, isRetired=false
- **Expected Output**: Not eligible for discount
- **Actual Output**: Not eligible for discount ✅

### Test 4
- **Input**: age=59, isRetired=true
- **Expected Output**: Not eligible for discount
- **Actual Output**: Not eligible for discount ✅

**Manual Tweaks**: None.

## Bug 3 - bug3_fixed.py

### Test 1
- **Input**: [85,90,78]
- **Expected Output**: 84.33
- **Actual Output**: 84.33 ✅

### Test 2
- **Input**: []
- **Expected Output**: 0
- **Actual Output**: 0 ✅

### Test 3
- **Input**: [100]
- **Expected Output**: 100.0
- **Actual Output**: 100.0 ✅

**Manual Tweaks**: None.

## Bug 4 - bug4_fixed.py

### Test 1
- **Input**: [3,7,2,9,4]
- **Expected Output**: 9
- **Actual Output**: 9 ✅

### Test 2
- **Input**: [-5,-2,-8]
- **Expected Output**: -2
- **Actual Output**: -2 ✅

### Test 3
- **Input**: []
- **Expected Output**: None
- **Actual Output**: None ✅

**Manual Tweaks**: None.

## Bug 5 - bug5_fixed.js

### Test 1
- **Input**: [19,5,42,2,77]
- **Expected Output**: 7
- **Actual Output**: 7 ✅

### Test 2
- **Input**: [100,9,30]
- **Expected Output**: 39
- **Actual Output**: 39 ✅

### Test 3
- **Input**: [4]
- **Expected Output**: 0
- **Actual Output**: 0 ✅

**Manual Tweaks**: None.

## Bug 6 - bug6_fixed.cpp

### Test 1
- **Input**: {3,7,2,9,4}
- **Expected Output**: 9
- **Actual Output**: 9 ✅

### Test 2
- **Input**: {-5,-2,-8}
- **Expected Output**: -2
- **Actual Output**: -2 ✅

### Test 3
- **Input**: {42}
- **Expected Output**: 42
- **Actual Output**: 42 ✅

**Manual Tweaks**: None. The function expects a non-empty vector.

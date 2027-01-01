#!/usr/bin/python3
"""
Finds the maximum value in a list of integers.
"""


def find_max(nums):
    if not nums:
        return None
    max_val = nums[0]
    for i in range(1, len(nums)):
        if nums[i] > max_val:
            max_val = nums[i]
    return max_val


if __name__ == "__main__":
    values = [3, 7, 2, 9, 4]
    print("Values:", values)
    result = find_max(values)
    print("Max value:", result)
    more_values = [10, 25, 5, 42, 18]
    print("More values:", more_values)
    print("Max value 2:", find_max(more_values))

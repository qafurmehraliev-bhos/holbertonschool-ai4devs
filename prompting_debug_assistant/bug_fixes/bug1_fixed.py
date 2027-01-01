#!/usr/bin/python3
"""
Returns the last n items from a given list.
"""


def get_last_n_items(items, n):
    if n <= 0:
        return []
    result = []
    # max() handles n larger than the list length
    start_index = max(0, len(items) - n)
    for i in range(start_index, len(items)):
        result.append(items[i])
    return result


if __name__ == "__main__":
    sample = [10, 20, 30, 40, 50]
    print(get_last_n_items(sample, 3))
    

#!/usr/bin/python3
"""
Calculates the average score from a list of student grades.
"""


def calculate_average(grades):
    total = 0
    for grade in grades:
        total += grade
    # Runtime bug: ZeroDivisionError if grades list is empty
    average = total / len(grades)
    return round(average, 2)


if __name__ == "__main__":
    scores = [85, 90, 78]
    print("Average:", calculate_average(scores))
    empty_scores = []
    print("Empty average:", calculate_average(empty_scores))

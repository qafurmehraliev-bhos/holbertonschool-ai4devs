#include <iostream>
#include <vector>

using namespace std;

// Finds the maximum value in a vector of integers
int findMax(const vector<int>& nums) {
    int maxVal = nums[0];
    for (int i = 1; i < nums.size(); i++) {
        if (nums[i] > maxVal) {
            maxVal = nums[i]
        } // Syntax bug: missing semicolon above
    }
    return maxVal;
}

int main() {
    vector<int> values = {3, 7, 2, 9, 4};
    cout << "Max value: " << findMax(values) << endl;
    return 0;
}

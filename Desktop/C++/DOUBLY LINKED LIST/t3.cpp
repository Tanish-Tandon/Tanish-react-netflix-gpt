#include <iostream>
#include <vector>
#include <algorithm>
#include <climits>

using namespace std;

inline int toIndex(char ch) {
    if (ch == 'a') return 0;
    if (ch == 'b') return 1;
    return 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cout << "Enter total number of elements: ";
    cin >> n;

    vector<char> arr(n);
    cout << "Enter the sequence (only a/b/c): ";
    for (int i = 0; i < n; i++) cin >> arr[i];

    int f;
    cout << "Enter number of fixed positions: ";
    cin >> f;

    vector<int> fixedPos(f);
    vector<bool> isFixed(n, false);
    cout << "Enter fixed positions (1-based): ";
    for (int i = 0; i < f; i++) {
        cin >> fixedPos[i];
        fixedPos[i]--; // convert to 0-based
        if (fixedPos[i] >= 0 && fixedPos[i] < n)
            isFixed[fixedPos[i]] = true;
    }

  
    int total[3] = {0, 0, 0};
    for (char c : arr) total[toIndex(c)]++;

    
    vector<int> order = {0, 1, 2};
    long long best = LLONG_MAX;
    bool possible = false;

    do {
      
        vector<char> target(n);
        int ptr = 0;
        for (int g = 0; g < 3; g++) {
            int letter = order[g];
            char symbol = (letter == 0 ? 'a' : letter == 1 ? 'b' : 'c');
            for (int k = 0; k < total[letter]; k++) {
                if (ptr < n) target[ptr++] = symbol;
            }
        }


        bool valid = true;
        for (int i = 0; i < n; i++) {
            if (isFixed[i] && arr[i] != target[i]) {
                valid = false;
                break;
            }
        }
        if (!valid) continue;

        possible = true;

    
        int mismatch[3][3] = {{0}};
        for (int i = 0; i < n; i++) {
            if (isFixed[i]) continue;
            int from = toIndex(arr[i]);
            int to = toIndex(target[i]);
            if (from != to) mismatch[from][to]++;
        }

        int swaps = 0;


        for (int i = 0; i < 3; i++) {
            for (int j = i + 1; j < 3; j++) {
                int pairs = min(mismatch[i][j], mismatch[j][i]);
                swaps += pairs;
                mismatch[i][j] -= pairs;
                mismatch[j][i] -= pairs;
            }
        }

     
        int leftover = 0;
        for (int i = 0; i < 3; i++)
            for (int j = 0; j < 3; j++)
                if (i != j) leftover += mismatch[i][j];

        swaps += 2 * (leftover / 3); 
        best = min(best, (long long)swaps);

    } while (next_permutation(order.begin(), order.end()));

    if (!possible)
        cout << "impossible\n";
    else
        cout << "Minimum swaps required: " << best << "\n";

    return 0;
}
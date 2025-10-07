#include <stdio.h>
#include <stdlib.h>
#include <time.h>

// Bubble Sort Function
void bubbleSort(int arr[], int n) {
    int i, j, temp;
    for (i = 0; i < n - 1; i++) {
        int swapped = 0; // To optimize when array becomes sorted early
        for (j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }
        // If no two elements were swapped in the inner loop, break
        if (!swapped)
            break;
    }
}

int main() {
    int n;
    printf("Enter number of elements (e.g. 10000, 20000, 40000, 60000): ");
    scanf("%d", &n);

    // Dynamic memory allocation
    int *arr = (int *)malloc(n * sizeof(int));
    if (arr == NULL) {
        printf("Memory allocation failed!\n");
        return 1;
    }

    // Seed random number generator
    srand(time(NULL));

    // Fill array with random integers
    for (int i = 0; i < n; i++) {
        arr[i] = rand() % 100000;  // numbers between 0 and 99999
    }

    printf("Sorting %d elements using Bubble Sort...\n", n);

    clock_t start = clock();
    bubbleSort(arr, n);
    clock_t end = clock();

    double time_taken = ((double)(end - start)) / CLOCKS_PER_SEC;

    printf("Sorting completed!\n");
    printf("Time taken: %.3f seconds\n", time_taken);

    // Uncomment below if you want to print sorted array (not recommended for 10k+ elements)
    /*
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
    */

    free(arr);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <time.h>

// Insertion Sort Function
void insertionSort(int arr[], int n) {
    int i, key, j;
    for (i = 1; i < n; i++) {
        key = arr[i];
        j = i - 1;

        // Move elements greater than key one position ahead
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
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

    printf("Sorting %d elements using Insertion Sort...\n", n);

    clock_t start = clock();
    insertionSort(arr, n);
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
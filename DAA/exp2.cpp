#include <stdio.h>
#include <stdlib.h>
#include <time.h>

void insertSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

void selectSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min_idx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        int temp = arr[i];
        arr[i] = arr[min_idx];
        arr[min_idx] = temp;
    }
}

void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }
        if (!swapped)
            break;
    }
}

void generateArray(int arr[], int n) {
    for (int i = 0; i < n; i++)
        arr[i] = rand() % 10000;
}

int measureTime(void (*sort_func)(int[], int), int arr[], int n) {
    clock_t start = clock();
    sort_func(arr, n);
    clock_t end = clock();
    return (int)(((double)(end - start) / CLOCKS_PER_SEC) * 1000);
}

int main() {
    srand(time(NULL));

    int sizes[] = {500, 2000, 10000, 50000, 100000};
    int count = sizeof(sizes) / sizeof(sizes[0]);

    printf("Input Size (n)   Insertion Sort Time (ms)   Selection Sort Time (ms)   Bubble Sort Time (ms)\n");
    printf("--------------------------------------------------------------------------------------------\n");

    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        int arr[n];

        generateArray(arr, n);
        int t1 = measureTime(insertSort, arr, n);

        generateArray(arr, n);
        int t2 = measureTime(selectSort, arr, n);

        generateArray(arr, n);
        int t3 = measureTime(bubbleSort, arr, n);

        printf("%-15d %-25d %-25d %-25d\n", n, t1, t2, t3);
    }

    printf("\nName: Tanish Tandon\n");
    printf("Roll No: 2301640130131\n");

    return 0;
}

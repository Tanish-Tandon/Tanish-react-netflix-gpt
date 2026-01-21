#include <stdio.h>
#include <stdbool.h>

int N;

bool isSafe(int board[10][10], int row, int col) {
    for (int i = 0; i < col; i++)
        if (board[row][i])
            return false;

    for (int i = row, j = col; i >= 0 && j >= 0; i--, j--)
        if (board[i][j])
            return false;

    for (int i = row, j = col; i < N && j >= 0; i++, j--)
        if (board[i][j])
            return false;

    return true;
}

bool solveNQUtil(int board[10][10], int col) {
    if (col >= N)
        return true;

    for (int i = 0; i < N; i++) {
        if (isSafe(board, i, col)) {
            board[i][col] = 1;

            if (solveNQUtil(board, col + 1))
                return true;

            board[i][col] = 0;
        }
    }
    return false;
}

void printSolution(int board[10][10]) {
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++)
            printf("%d ", board[i][j]);
        printf("\n");
    }
}

int main() {

    int board[10][10];

   
    for (int i = 0; i < 10; i++)
        for (int j = 0; j < 10; j++)
            board[i][j] = 0;

    scanf("%d", &N);

    if (!solveNQUtil(board, 0))
        printf("No solution exists\n");
    else
        printSolution(board);

    printf("Name: Tanish Tandon\n");
    printf("Roll No: 2301640130131\n");

    return 0;
}

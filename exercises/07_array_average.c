#include <stdio.h>
int main(void) {
    int n, values[100];
    if (scanf("%d", &n) != 1 || n < 1 || n > 100) return 1;
    double sum = 0.0;
    for (int i=0; i<n; ++i) {
        if (scanf("%d", &values[i]) != 1) return 1;
        sum += values[i];
    }
    printf("Average: %.2f\n", sum / n);
    return 0;
}

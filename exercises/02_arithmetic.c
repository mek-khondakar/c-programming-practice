#include <stdio.h>
int main(void) {
    int a, b;
    if (scanf("%d%d", &a, &b) != 2 ||
        a < -1000 || a > 1000 || b < -1000 || b > 1000) {
        fprintf(stderr, "Enter two integers in [-1000,1000].\n");
        return 1;
    }
    printf("Sum: %d\nDifference: %d\nProduct: %d\n", a+b, a-b, a*b);
    return 0;
}

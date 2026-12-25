#include <stdio.h>
int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) {
        fprintf(stderr, "Enter an integer from 0 to 20.\n");
        return 1;
    }
    unsigned long long answer = 1;
    for (int i = 2; i <= n; ++i) answer *= (unsigned)i;
    printf("%llu\n", answer);
    return 0;
}

#include <stdio.h>
static int is_prime(int n) {
    if (n < 2) return 0;
    for (int d = 2; d <= n / d; ++d)
        if (n % d == 0) return 0;
    return 1;
}
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    puts(is_prime(n) ? "Prime" : "Not prime");
    return 0;
}

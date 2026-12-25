#include <stdio.h>
static unsigned gcd(unsigned a, unsigned b) {
    while (b != 0) {
        unsigned rem = a % b;
        a = b; b = rem;
    }
    return a;
}
int main(void) {
    int a,b;
    if (scanf("%d%d", &a,&b)!=2 || a<0 || b<0 || (a==0 && b==0)) return 1;
    printf("GCD: %u\n", gcd((unsigned)a,(unsigned)b));
    return 0;
}

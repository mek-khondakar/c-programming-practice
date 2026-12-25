#include <stdio.h>
static void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
int main(void) {
    int x,y;
    if (scanf("%d%d", &x,&y) != 2) return 1;
    swap(&x,&y);
    printf("%d %d\n", x,y);
    return 0;
}

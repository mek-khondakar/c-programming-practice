#include <stdio.h>
static int search(const int data[], int n, int target) {
    for (int i=0; i<n; ++i) if (data[i] == target) return i;
    return -1;
}
int main(void) {
    int n, target, data[100];
    if (scanf("%d", &n) != 1 || n < 1 || n > 100) return 1;
    for (int i=0; i<n; ++i) if (scanf("%d", &data[i]) != 1) return 1;
    if (scanf("%d", &target) != 1) return 1;
    printf("Index: %d\n", search(data,n,target));
    return 0;
}

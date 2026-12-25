#include <stdio.h>
#include <string.h>
int main(void) {
    char text[128];
    if (!fgets(text, sizeof text, stdin)) return 1;
    size_t n = strcspn(text, "\n");
    for (size_t i=n; i>0; --i) putchar(text[i-1]);
    putchar('\n');
    return 0;
}

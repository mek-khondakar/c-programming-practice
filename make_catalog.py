from pathlib import Path
import json
items=[
("01_hello","Hello, C","Basics","Your first C program: include stdio and print a line.", "", "Hello, C!\n", r'''#include <stdio.h>
int main(void) {
    puts("Hello, C!");
    return 0;
}
'''),
("02_arithmetic","Arithmetic","Basics","Practice integer input, addition, subtraction and multiplication with bounded values.", "7 3\n", "Sum: 10\nDifference: 4\nProduct: 21\n",r'''#include <stdio.h>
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
'''),
("03_even_odd","Even or odd","Conditionals","Use the remainder operator and a conditional.", "17\n","Odd\n",r'''#include <stdio.h>
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    puts(n % 2 == 0 ? "Even" : "Odd");
    return 0;
}
'''),
("04_largest","Largest of three","Conditionals","Use comparisons to find a maximum without sorting.", "12 7 30\n","Largest: 30\n",r'''#include <stdio.h>
int main(void) {
    int a, b, c;
    if (scanf("%d%d%d", &a, &b, &c) != 3) return 1;
    int max = a;
    if (b > max) max = b;
    if (c > max) max = c;
    printf("Largest: %d\n", max);
    return 0;
}
'''),
("05_factorial","Factorial","Loops","Practice multiplication inside a loop; bound input to avoid overflowing unsigned long long.", "5\n","120\n",r'''#include <stdio.h>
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
'''),
("06_prime","Prime number","Loops","Use trial division through the square root without multiplying divisors.", "29\n","Prime\n",r'''#include <stdio.h>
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
'''),
("07_array_average","Array average","Arrays","Read bounded numbers into an array, sum safely, and calculate a decimal average.", "5\n12 15 20 18 10\n","Average: 15.00\n",r'''#include <stdio.h>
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
'''),
("08_linear_search","Linear search","Arrays","Traverse an array to return the first matching index or -1.", "5\n4 7 1 8 7\n7\n","Index: 1\n",r'''#include <stdio.h>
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
'''),
("09_string_reverse","Reverse a string","Strings","Use a bounded buffer, remove the newline, and print characters in reverse order.", "hello\n","olleh\n",r'''#include <stdio.h>
#include <string.h>
int main(void) {
    char text[128];
    if (!fgets(text, sizeof text, stdin)) return 1;
    size_t n = strcspn(text, "\n");
    for (size_t i=n; i>0; --i) putchar(text[i-1]);
    putchar('\n');
    return 0;
}
'''),
("10_gcd","Greatest common divisor","Functions","Implement Euclid's algorithm using repeated remainders and non-negative inputs.", "48 18\n","GCD: 6\n",r'''#include <stdio.h>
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
'''),
("11_swap","Swap with pointers","Pointers","Understand how pointers let a function change caller variables.", "10 20\n","20 10\n",r'''#include <stdio.h>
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
'''),
("12_struct","Student record","Structures","Group a student name, ID and grade in a structure using bounded text input.", "Rafi 102 3.5\n","Rafi | 102 | 3.50\n",r'''#include <stdio.h>
typedef struct {
    char name[40];
    int id;
    double gpa;
} Student;
int main(void) {
    Student s;
    if (scanf("%39s%d%lf",s.name,&s.id,&s.gpa)!=3 ||
        s.id < 1 || !(s.gpa >= 0.0 && s.gpa <= 4.0)) return 1;
    printf("%s | %d | %.2f\n",s.name,s.id,s.gpa);
    return 0;
}
''')]
catalog=[]
for slug,title,topic,description,stdin,stdout,code in items:
 Path("exercises",slug+".c").write_text(code)
 catalog.append(dict(slug=slug,title=title,topic=topic,description=description,stdin=stdin,stdout=stdout,code=code))
Path("catalog.js").write_text("export const catalog = "+json.dumps(catalog,indent=2)+";\n")
Path("tests/cases.json").write_text(json.dumps([dict(file=x["slug"]+".c",input=x["stdin"],expected=x["stdout"]) for x in catalog],indent=2)+"\n")

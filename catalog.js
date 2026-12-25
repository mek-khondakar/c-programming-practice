export const catalog = [
  {
    "slug": "01_hello",
    "title": "Hello, C",
    "topic": "Basics",
    "description": "Your first C program: include stdio and print a line.",
    "stdin": "",
    "stdout": "Hello, C!\n",
    "code": "#include <stdio.h>\nint main(void) {\n    puts(\"Hello, C!\");\n    return 0;\n}\n"
  },
  {
    "slug": "02_arithmetic",
    "title": "Arithmetic",
    "topic": "Basics",
    "description": "Practice integer input, addition, subtraction and multiplication with bounded values.",
    "stdin": "7 3\n",
    "stdout": "Sum: 10\nDifference: 4\nProduct: 21\n",
    "code": "#include <stdio.h>\nint main(void) {\n    int a, b;\n    if (scanf(\"%d%d\", &a, &b) != 2 ||\n        a < -1000 || a > 1000 || b < -1000 || b > 1000) {\n        fprintf(stderr, \"Enter two integers in [-1000,1000].\\n\");\n        return 1;\n    }\n    printf(\"Sum: %d\\nDifference: %d\\nProduct: %d\\n\", a+b, a-b, a*b);\n    return 0;\n}\n"
  },
  {
    "slug": "03_even_odd",
    "title": "Even or odd",
    "topic": "Conditionals",
    "description": "Use the remainder operator and a conditional.",
    "stdin": "17\n",
    "stdout": "Odd\n",
    "code": "#include <stdio.h>\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    puts(n % 2 == 0 ? \"Even\" : \"Odd\");\n    return 0;\n}\n"
  },
  {
    "slug": "04_largest",
    "title": "Largest of three",
    "topic": "Conditionals",
    "description": "Use comparisons to find a maximum without sorting.",
    "stdin": "12 7 30\n",
    "stdout": "Largest: 30\n",
    "code": "#include <stdio.h>\nint main(void) {\n    int a, b, c;\n    if (scanf(\"%d%d%d\", &a, &b, &c) != 3) return 1;\n    int max = a;\n    if (b > max) max = b;\n    if (c > max) max = c;\n    printf(\"Largest: %d\\n\", max);\n    return 0;\n}\n"
  },
  {
    "slug": "05_factorial",
    "title": "Factorial",
    "topic": "Loops",
    "description": "Practice multiplication inside a loop; bound input to avoid overflowing unsigned long long.",
    "stdin": "5\n",
    "stdout": "120\n",
    "code": "#include <stdio.h>\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n < 0 || n > 20) {\n        fprintf(stderr, \"Enter an integer from 0 to 20.\\n\");\n        return 1;\n    }\n    unsigned long long answer = 1;\n    for (int i = 2; i <= n; ++i) answer *= (unsigned)i;\n    printf(\"%llu\\n\", answer);\n    return 0;\n}\n"
  },
  {
    "slug": "06_prime",
    "title": "Prime number",
    "topic": "Loops",
    "description": "Use trial division through the square root without multiplying divisors.",
    "stdin": "29\n",
    "stdout": "Prime\n",
    "code": "#include <stdio.h>\nstatic int is_prime(int n) {\n    if (n < 2) return 0;\n    for (int d = 2; d <= n / d; ++d)\n        if (n % d == 0) return 0;\n    return 1;\n}\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    puts(is_prime(n) ? \"Prime\" : \"Not prime\");\n    return 0;\n}\n"
  },
  {
    "slug": "07_array_average",
    "title": "Array average",
    "topic": "Arrays",
    "description": "Read bounded numbers into an array, sum safely, and calculate a decimal average.",
    "stdin": "5\n12 15 20 18 10\n",
    "stdout": "Average: 15.00\n",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, values[100];\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 100) return 1;\n    double sum = 0.0;\n    for (int i=0; i<n; ++i) {\n        if (scanf(\"%d\", &values[i]) != 1) return 1;\n        sum += values[i];\n    }\n    printf(\"Average: %.2f\\n\", sum / n);\n    return 0;\n}\n"
  },
  {
    "slug": "08_linear_search",
    "title": "Linear search",
    "topic": "Arrays",
    "description": "Traverse an array to return the first matching index or -1.",
    "stdin": "5\n4 7 1 8 7\n7\n",
    "stdout": "Index: 1\n",
    "code": "#include <stdio.h>\nstatic int search(const int data[], int n, int target) {\n    for (int i=0; i<n; ++i) if (data[i] == target) return i;\n    return -1;\n}\nint main(void) {\n    int n, target, data[100];\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 100) return 1;\n    for (int i=0; i<n; ++i) if (scanf(\"%d\", &data[i]) != 1) return 1;\n    if (scanf(\"%d\", &target) != 1) return 1;\n    printf(\"Index: %d\\n\", search(data,n,target));\n    return 0;\n}\n"
  },
  {
    "slug": "09_string_reverse",
    "title": "Reverse a string",
    "topic": "Strings",
    "description": "Use a bounded buffer, remove the newline, and print characters in reverse order.",
    "stdin": "hello\n",
    "stdout": "olleh\n",
    "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char text[128];\n    if (!fgets(text, sizeof text, stdin)) return 1;\n    size_t n = strcspn(text, \"\\n\");\n    for (size_t i=n; i>0; --i) putchar(text[i-1]);\n    putchar('\\n');\n    return 0;\n}\n"
  },
  {
    "slug": "10_gcd",
    "title": "Greatest common divisor",
    "topic": "Functions",
    "description": "Implement Euclid's algorithm using repeated remainders and non-negative inputs.",
    "stdin": "48 18\n",
    "stdout": "GCD: 6\n",
    "code": "#include <stdio.h>\nstatic unsigned gcd(unsigned a, unsigned b) {\n    while (b != 0) {\n        unsigned rem = a % b;\n        a = b; b = rem;\n    }\n    return a;\n}\nint main(void) {\n    int a,b;\n    if (scanf(\"%d%d\", &a,&b)!=2 || a<0 || b<0 || (a==0 && b==0)) return 1;\n    printf(\"GCD: %u\\n\", gcd((unsigned)a,(unsigned)b));\n    return 0;\n}\n"
  },
  {
    "slug": "11_swap",
    "title": "Swap with pointers",
    "topic": "Pointers",
    "description": "Understand how pointers let a function change caller variables.",
    "stdin": "10 20\n",
    "stdout": "20 10\n",
    "code": "#include <stdio.h>\nstatic void swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\nint main(void) {\n    int x,y;\n    if (scanf(\"%d%d\", &x,&y) != 2) return 1;\n    swap(&x,&y);\n    printf(\"%d %d\\n\", x,y);\n    return 0;\n}\n"
  },
  {
    "slug": "12_struct",
    "title": "Student record",
    "topic": "Structures",
    "description": "Group a student name, ID and grade in a structure using bounded text input.",
    "stdin": "Rafi 102 3.5\n",
    "stdout": "Rafi | 102 | 3.50\n",
    "code": "#include <stdio.h>\ntypedef struct {\n    char name[40];\n    int id;\n    double gpa;\n} Student;\nint main(void) {\n    Student s;\n    if (scanf(\"%39s%d%lf\",s.name,&s.id,&s.gpa)!=3 ||\n        s.id < 1 || !(s.gpa >= 0.0 && s.gpa <= 4.0)) return 1;\n    printf(\"%s | %d | %.2f\\n\",s.name,s.id,s.gpa);\n    return 0;\n}\n"
  }
];

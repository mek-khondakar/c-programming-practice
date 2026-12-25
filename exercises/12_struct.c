#include <stdio.h>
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

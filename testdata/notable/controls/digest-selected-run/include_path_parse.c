#include <contrib/libs/double-conversion/double-conversion/double-conversion.h>
#include <stdio.h>
#include <string.h>

int parse_float(const char *data, size_t len)
{
    char *c = (char *)alloca(len + 1);
    memcpy(c, data, len);
    c[len] = 0;
    float ret;
    char extra;
    if (sscanf(c, "%f%c", &ret, &extra) == 1)
        return 0;
    return -1;
}

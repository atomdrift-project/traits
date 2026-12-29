#include <string.h>
int looks_like_email(const char *s) { return strchr(s, '@') != 0; }

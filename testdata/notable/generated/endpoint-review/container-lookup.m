// Container path lookup and a provider ID do not establish a sandbox escape.
#include <sys/mount.h>
#include <sys/fsgetpath.h>
const char *root = "/private/var/mobile/Containers/Data/Application/";
const char *provider = "com.apple.FileProvider.LocalStorage";
void lookup(void) { statfs(0, 0); fsgetpath(0, 0, 0, 0); }

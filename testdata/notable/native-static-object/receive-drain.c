#include <sys/socket.h>
void drain(int fd) {
 char buf[1024];
 while (recv(fd, buf, sizeof(buf), 0) >= 0) {}
}

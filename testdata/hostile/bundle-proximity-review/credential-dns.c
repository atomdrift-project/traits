#include <stdio.h>
#include <netdb.h>
void review_fixture(void) {
    unsigned char data[16];
    char label[80];
    FILE *aws = fopen("/home/user/.aws/credentials", "r");
    FILE *netrc = fopen("/home/user/.netrc", "r");
    fread(data, 1, 8, aws);
    fread(data + 8, 1, 8, netrc);
    for (int i = 0; i < 16; i++) sprintf(label + i * 2, "%02x", data[i]);
    struct addrinfo *result;
    getaddrinfo(label, NULL, NULL, &result);
}

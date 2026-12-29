/* network utilities */

bool dnslookup(char *pszHost, char *pszBuffer, DWORD dwSize);
bool ip_privateip(char *pszIP);
bool ip_validip(char *pszIP);
USHORT tcpchecksum(USHORT *usBuffer, int nSize);

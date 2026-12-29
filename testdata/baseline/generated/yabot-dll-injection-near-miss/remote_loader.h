/*  loader helper  */

bool load_remote_library(DWORD dwPID, const char *pszLibraryPath);
void free_remote_library(DWORD dwPID, DWORD dwBaseAddress);

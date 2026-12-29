// Benign local ALPC client that neither manipulates debug objects nor targets auto-elevating binaries.
#include <windows.h>

int ConnectLocalService(void) {
    const wchar_t *prot = L"ncalrpc";
    const wchar_t *endpoint = L"local-diagnostic-pipe";
    return (int)((SIZE_T)prot + (SIZE_T)endpoint);
}

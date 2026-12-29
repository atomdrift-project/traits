#include <windows.h>
#include <objbase.h>
#include <stdio.h>

int CheckTempComAvailability(const CLSID *clsid, const IID *iid) {
    char tempDir[MAX_PATH];
    if (!GetTempPathA(MAX_PATH, tempDir)) return 1;

    IUnknown *unk = NULL;
    HRESULT hr = CoCreateInstance(clsid, NULL, CLSCTX_LOCAL_SERVER, iid, (void **)&unk);
    if (FAILED(hr) || !unk) return 2;

    CoSetProxyBlanket(unk, RPC_C_AUTHN_DEFAULT, RPC_C_AUTHZ_DEFAULT,
                      COLE_DEFAULT_PRINCIPAL, RPC_C_AUTHN_LEVEL_PKT_PRIVACY,
                      RPC_C_IMP_LEVEL_IMPERSONATE, NULL, EOAC_DYNAMIC_CLOAKING);
    unk->lpVtbl->Release(unk);
    return 0;
}

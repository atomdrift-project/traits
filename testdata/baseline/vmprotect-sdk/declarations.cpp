// VMProtectDecryptStringA("label"); VMProtectSetSerialNumber("serial");
extern const char *VMProtectDecryptStringA(const char *value);
extern const wchar_t *VMProtectDecryptStringW(const wchar_t *value);
extern int VMProtectSetSerialNumber(const char *serial);
const char *documentation = "VMProtectActivateLicense(key, serial, size)";

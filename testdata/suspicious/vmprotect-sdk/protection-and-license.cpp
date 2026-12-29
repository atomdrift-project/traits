const char *label() {
    return VMProtectDecryptStringA("Product label");
}
const wchar_t *wide_label() {
    return VMProtectDecryptStringW(L"Product label");
}
void set_license(const char *serial) {
    VMProtectSetSerialNumber(serial);
}

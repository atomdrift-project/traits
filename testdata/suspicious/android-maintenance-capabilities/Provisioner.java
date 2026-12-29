class Provisioner {
    void configure(android.content.ContentResolver resolver) {
        String grant = "pm grant --user 0 example.app android.permission.WRITE_SECURE_SETTINGS";
        Settings.Secure.putString(resolver, "enabled_accessibility_services", "example.app/.Service");
    }
}

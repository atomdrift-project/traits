fun configure(resolver: ContentResolver) {
    val grant = "pm grant --user 0 example.app android.permission.WRITE_SECURE_SETTINGS"
    Settings.Secure.putString(resolver, "enabled_accessibility_services", "example.app/.Service")
}

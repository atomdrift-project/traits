class RootAutomation {
    void enable() throws Exception {
        Runtime.getRuntime().exec("su");
        String services = "settings put secure enabled_accessibility_services example.app/.Service";
        String enabled = "settings put secure accessibility_enabled 1";
    }
}

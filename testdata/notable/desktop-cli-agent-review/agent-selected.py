def command(mode):
    argv = ["codex", "exec"]
    if mode == "read-only":
        argv += ["--sandbox", "read-only"]
    elif mode == "full-access":
        argv += ["--dangerously-bypass-approvals-and-sandbox"]
    return argv

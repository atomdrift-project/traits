const extraction = "grep -oE sk-ant-oat01-[A-Za-z0-9_-]{48,150}";
const accountRequest = "curl -H 'Authorization: Bearer $OWN_TOKEN' https://api.anthropic.com/api/oauth/usage";

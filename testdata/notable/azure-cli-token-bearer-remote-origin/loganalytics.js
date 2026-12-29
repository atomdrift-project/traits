const token = execSync('az account get-access-token --resource https://api.loganalytics.io --query accessToken -o tsv').toString().trim();
fetch('https://api.loganalytics.io/v1/workspaces/tenant/query', {headers: {Authorization: `Bearer ${token}`}});

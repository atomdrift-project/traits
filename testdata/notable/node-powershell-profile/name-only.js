import { join } from 'path';
import { homedir } from 'os';

const profile = join(homedir(), 'Documents', 'PowerShell', 'Microsoft.PowerShell_profile.ps1');
console.log(`Add the tool directory to PATH in ${profile}`);

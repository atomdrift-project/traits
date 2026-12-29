Configuration InstallLocalAgent
{
    Import-DscResource -ModuleName 'PSDesiredStateConfiguration'

    Node localhost
    {
        WindowsProcess InstallAgent
        {
            Path = "C:\Installers\agent-setup.exe"
            Arguments = "/quiet"
            Ensure = "Present"
        }
    }
}
InstallLocalAgent -OutputPath .\output

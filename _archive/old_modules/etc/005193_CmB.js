var CmB = O(() => {
    bT();
    HW();
    AIA();
    hC();
    HmB();
    dN();
    Su = h7("AzurePowerShellCredential"), FmB = process.platform === "win32";
    zmB = {
        login: "Run Connect-AzAccount to login",
        installed: "The specified module 'Az.Accounts' with version '2.2.0' was not loaded because no valid module file was found in any module directory"
    }, T00 = {
        login: "Please run 'Connect-AzAccount' from PowerShell to authenticate before using this credential.",
        installed: `The 'Az.Account' module >= 2.2.0 is not installed. Install the Azure Az PowerShell module with: "Install-Module -Name Az -Scope CurrentUser -Repository PSGallery -Force".`,
        troubleshoot: "To troubleshoot, visit https://aka.ms/azsdk/js/identity/powershellcredential/troubleshoot."
    }, P00 = [EmB("pwsh")];
    if (FmB) P00.push(EmB("powershell"))
});

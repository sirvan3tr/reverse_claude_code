class S00 {
    constructor(A) {
        if (A === null || A === void 0 ? void 0 : A.tenantId) Qw(Su, A === null || A === void 0 ? void 0 : A.tenantId), this.tenantId = A === null || A === void 0 ? void 0 : A.tenantId;
        this.additionallyAllowedTenantIds = Bw(A === null || A === void 0 ? void 0 : A.additionallyAllowedTenants), this.timeout = A === null || A === void 0 ? void 0 : A.processTimeoutInMs
    }
    async getAzurePowerShellAccessToken(A, Q, B) {
        for (let G of [...P00]) {
            try {
                await DmB([
                    [G, "/?"]
                ], B)
            } catch (J) {
                P00.shift();
                continue
            }
            let Y = (await DmB([
                [G, "-NoProfile", "-NonInteractive", "-Command", `
          $tenantId = "${Q!==null&&Q!==void 0?Q:""}"
          $m = Import-Module Az.Accounts -MinimumVersion 2.2.0 -PassThru
          $useSecureString = $m.Version -ge [version]'2.17.0'

          $params = @{
            ResourceUrl = "${A}"
          }

          if ($tenantId.Length -gt 0) {
            $params["TenantId"] = $tenantId
          }

          if ($useSecureString) {
            $params["AsSecureString"] = $true
          }

          $token = Get-AzAccessToken @params

          $result = New-Object -TypeName PSObject
          $result | Add-Member -MemberType NoteProperty -Name ExpiresOn -Value $token.ExpiresOn
          if ($useSecureString) {
            $result | Add-Member -MemberType NoteProperty -Name Token -Value (ConvertFrom-SecureString -AsPlainText $token.Token)
          } else {
            $result | Add-Member -MemberType NoteProperty -Name Token -Value $token.Token
          }

          Write-Output (ConvertTo-Json $result)
          `]
            ]))[0];
            return LT3(Y)
        }
        throw Error("Unable to execute PowerShell. Ensure that it is installed in your system")
    }
    async getToken(A, Q = {}) {
        return iJ.withSpan(`${this.constructor.name}.getToken`, Q, async () => {
            let B = gC(this.tenantId, Q, this.additionallyAllowedTenantIds),
                G = typeof A === "string" ? A : A[0];
            if (B) Qw(Su, B);
            try {
                eXA(G, Su), Su.getToken.info(`Using the scope ${G}`);
                let Z = t21(G),
                    Y = await this.getAzurePowerShellAccessToken(Z, B, this.timeout);
                return Su.getToken.info(cH(A)), {
                    token: Y.Token,
                    expiresOnTimestamp: new Date(Y.ExpiresOn).getTime(),
                    tokenType: "Bearer"
                }
            } catch (Z) {
                if (NT3(Z)) {
                    let J = new F4(T00.installed);
                    throw Su.getToken.info(UG(G, J)), J
                } else if (qT3(Z)) {
                    let J = new F4(T00.login);
                    throw Su.getToken.info(UG(G, J)), J
                }
                let Y = new F4(`${Z}. ${T00.troubleshoot}`);
                throw Su.getToken.info(UG(G, Y)), Y
            }
        })
    }
}

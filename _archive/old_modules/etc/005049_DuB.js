var DuB = O(() => {
    qG();
    aQA();
    nQA();
    dXA();
    QJ();
    uQA(); /*! @azure/msal-node v3.8.1 2025-10-29 */
    HuB = {
        win32: `${process.env.ProgramData}\\AzureConnectedMachineAgent\\Tokens\\`,
        linux: "/var/opt/azcmagent/tokens/"
    }, Ej3 = {
        win32: `${process.env.ProgramFiles}\\AzureConnectedMachineAgent\\himds.exe`,
        linux: "/opt/azcmagent/bin/himds"
    };
    Aa = class Aa extends Kw {
        constructor(A, Q, B, G, Z, Y) {
            super(A, Q, B, G, Z);
            this.identityEndpoint = Y
        }
        static getEnvironmentVariables() {
            let A = process.env[p4.IDENTITY_ENDPOINT],
                Q = process.env[p4.IMDS_ENDPOINT];
            if (!A || !Q) {
                let B = Ej3[process.platform];
                try {
                    Kj3(B, WuB.F_OK | WuB.R_OK), A = KuB, Q = VuB
                } catch (G) {}
            }
            return [A, Q]
        }
        static tryCreate(A, Q, B, G, Z, Y) {
            let [J, X] = Aa.getEnvironmentVariables();
            if (!J || !X) return A.info(`[Managed Identity] ${Y6.AZURE_ARC} managed identity is unavailable through environment variables because one or both of '${p4.IDENTITY_ENDPOINT}' and '${p4.IMDS_ENDPOINT}' are not defined. ${Y6.AZURE_ARC} managed identity is also unavailable through file detection.`), null;
            if (X === VuB) A.info(`[Managed Identity] ${Y6.AZURE_ARC} managed identity is available through file detection. Defaulting to known ${Y6.AZURE_ARC} endpoint: ${KuB}. Creating ${Y6.AZURE_ARC} managed identity.`);
            else {
                let I = Aa.getValidatedEnvVariableUrlString(p4.IDENTITY_ENDPOINT, J, Y6.AZURE_ARC, A);
                I.endsWith("/") && I.slice(0, -1), Aa.getValidatedEnvVariableUrlString(p4.IMDS_ENDPOINT, X, Y6.AZURE_ARC, A), A.info(`[Managed Identity] Environment variables validation passed for ${Y6.AZURE_ARC} managed identity. Endpoint URI: ${I}. Creating ${Y6.AZURE_ARC} managed identity.`)
            }
            if (Y.idType !== jX.SYSTEM_ASSIGNED) throw FW(X21);
            return new Aa(A, Q, B, G, Z, J)
        }
        createRequest(A) {
            let Q = new lN(AJ.GET, this.identityEndpoint.replace("localhost", "127.0.0.1"));
            return Q.headers[Xw.METADATA_HEADER_NAME] = "true", Q.queryParameters[RK.API_VERSION] = Fj3, Q.queryParameters[RK.RESOURCE] = A, Q
        }
        async getServerTokenResponseAsync(A, Q, B, G) {
            let Z;
            if (A.status === R6.UNAUTHORIZED) {
                let Y = A.headers["www-authenticate"];
                if (!Y) throw FW(K21);
                if (!Y.includes("Basic realm=")) throw FW(V21);
                let J = Y.split("Basic realm=")[1];
                if (!HuB.hasOwnProperty(process.platform)) throw FW(J21);
                let X = HuB[process.platform],
                    I = Dj3.basename(J);
                if (!I.endsWith(".key")) throw FW(G21);
                if (X + I !== J) throw FW(Z21);
                let W;
                try {
                    W = await Vj3(J).size
                } catch (H) {
                    throw FW(TRA)
                }
                if (W > LkB) throw FW(Y21);
                let K;
                try {
                    K = Hj3(J, zF.UTF8)
                } catch (H) {
                    throw FW(TRA)
                }
                let V = `Basic ${K}`;
                this.logger.info("[Managed Identity] Adding authorization header to the request."), B.headers[Xw.AUTHORIZATION_HEADER_NAME] = V;
                try {
                    Z = await Q.sendGetRequestAsync(B.computeUri(), G)
                } catch (H) {
                    if (H instanceof _6) throw H;
                    else throw YQ(EZ.networkError)
                }
            }
            return this.getServerTokenResponse(Z || A)
        }
    }
});

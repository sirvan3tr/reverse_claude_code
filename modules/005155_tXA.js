class tXA {
    constructor(A, Q) {
        var B, G;
        this.msiRetryConfig = {
            maxRetries: 5,
            startDelayInMs: 800,
            intervalIncrement: 2
        };
        let Z;
        if (typeof A === "string") this.clientId = A, Z = Q !== null && Q !== void 0 ? Q : {};
        else this.clientId = A === null || A === void 0 ? void 0 : A.clientId, Z = A !== null && A !== void 0 ? A : {};
        this.resourceId = Z === null || Z === void 0 ? void 0 : Z.resourceId, this.objectId = Z === null || Z === void 0 ? void 0 : Z.objectId;
        let Y = [{
            key: "clientId",
            value: this.clientId
        }, {
            key: "resourceId",
            value: this.resourceId
        }, {
            key: "objectId",
            value: this.objectId
        }].filter((X) => X.value);
        if (Y.length > 1) throw Error(`ManagedIdentityCredential: only one of 'clientId', 'resourceId', or 'objectId' can be provided. Received values: ${JSON.stringify({clientId:this.clientId,resourceId:this.resourceId,objectId:this.objectId})}`);
        if (Z.allowInsecureConnection = !0, ((B = Z.retryOptions) === null || B === void 0 ? void 0 : B.maxRetries) !== void 0) this.msiRetryConfig.maxRetries = Z.retryOptions.maxRetries;
        this.identityClient = new wXA(Object.assign(Object.assign({}, Z), {
            additionalPolicies: [{
                policy: juB(this.msiRetryConfig),
                position: "perCall"
            }]
        })), this.managedIdentityApp = new ov({
            managedIdentityIdParams: {
                userAssignedClientId: this.clientId,
                userAssignedResourceId: this.resourceId,
                userAssignedObjectId: this.objectId
            },
            system: {
                disableInternalRetries: !0,
                networkClient: this.identityClient,
                loggerOptions: {
                    logLevel: a21(gQ1()),
                    piiLoggingEnabled: (G = Z.loggingOptions) === null || G === void 0 ? void 0 : G.enableUnsafeSupportLogging,
                    loggerCallback: n21(nN)
                }
            }
        }), this.isAvailableIdentityClient = new wXA(Object.assign(Object.assign({}, Z), {
            retryOptions: {
                maxRetries: 0
            }
        }));
        let J = this.managedIdentityApp.getManagedIdentitySource();
        if (J === "CloudShell") {
            if (this.clientId || this.resourceId || this.objectId) throw nN.warning(`CloudShell MSI detected with user-provided IDs - throwing. Received values: ${JSON.stringify({clientId:this.clientId,resourceId:this.resourceId,objectId:this.objectId})}.`), new F4("ManagedIdentityCredential: Specifying a user-assigned managed identity is not supported for CloudShell at runtime. When using Managed Identity in CloudShell, omit the clientId, resourceId, and objectId parameters.")
        }
        if (J === "ServiceFabric") {
            if (this.clientId || this.resourceId || this.objectId) throw nN.warning(`Service Fabric detected with user-provided IDs - throwing. Received values: ${JSON.stringify({clientId:this.clientId,resourceId:this.resourceId,objectId:this.objectId})}.`), new F4(`ManagedIdentityCredential: ${PvB}`)
        }
        if (nN.info(`Using ${J} managed identity.`), Y.length === 1) {
            let {
                key: X,
                value: I
            } = Y[0];
            nN.info(`${J} with ${X}: ${I}`)
        }
    }
    async getToken(A, Q = {}) {
        nN.getToken.info("Using the MSAL provider for Managed Identity.");
        let B = wMA(A);
        if (!B) throw new F4(`ManagedIdentityCredential: Multiple scopes are not supported. Scopes: ${JSON.stringify(A)}`);
        return iJ.withSpan("ManagedIdentityCredential.getToken", Q, async () => {
            var G;
            try {
                let Z = await M00.isAvailable(this.clientId),
                    Y = this.managedIdentityApp.getManagedIdentitySource(),
                    J = Y === "DefaultToImds" || Y === "Imds";
                if (nN.getToken.info(`MSAL Identity source: ${Y}`), Z) {
                    nN.getToken.info("Using the token exchange managed identity.");
                    let I = await M00.getToken({
                        scopes: A,
                        clientId: this.clientId,
                        identityClient: this.identityClient,
                        retryConfig: this.msiRetryConfig,
                        resourceId: this.resourceId
                    });
                    if (I === null) throw new F4("Attempted to use the token exchange managed identity, but received a null response.");
                    return I
                } else if (J) {
                    if (nN.getToken.info("Using the IMDS endpoint to probe for availability."), !await X00.isAvailable({
                            scopes: A,
                            clientId: this.clientId,
                            getTokenOptions: Q,
                            identityClient: this.isAvailableIdentityClient,
                            resourceId: this.resourceId
                        })) throw new F4("Attempted to use the IMDS endpoint, but it is not available.")
                }
                nN.getToken.info("Calling into MSAL for managed identity token.");
                let X = await this.managedIdentityApp.acquireToken({
                    resource: B
                });
                return this.ensureValidMsalToken(A, X, Q), nN.getToken.info(cH(A)), {
                    expiresOnTimestamp: X.expiresOn.getTime(),
                    token: X.accessToken,
                    refreshAfterTimestamp: (G = X.refreshOn) === null || G === void 0 ? void 0 : G.getTime(),
                    tokenType: "Bearer"
                }
            } catch (Z) {
                if (nN.getToken.error(UG(A, Z)), Z.name === "AuthenticationRequiredError") throw Z;
                if ($T3(Z)) throw new F4(`ManagedIdentityCredential: Network unreachable. Message: ${Z.message}`, {
                    cause: Z
                });
                throw new F4(`ManagedIdentityCredential: Authentication failed. Message ${Z.message}`, {
                    cause: Z
                })
            }
        })
    }
    ensureValidMsalToken(A, Q, B) {
        let G = (Z) => {
            return nN.getToken.info(Z), new Ju({
                scopes: Array.isArray(A) ? A : [A],
                getTokenOptions: B,
                message: Z
            })
        };
        if (!Q) throw G("No response.");
        if (!Q.expiresOn) throw G('Response had no "expiresOn" property.');
        if (!Q.accessToken) throw G('Response had no "accessToken" property.')
    }
}


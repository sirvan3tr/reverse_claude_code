var OK = O(() => {
    JR();
    DW(); /*! @azure/msal-common v15.13.1 2025-10-29 */
    j6 = {
        [vn]: "The client info could not be parsed/decoded correctly",
        [BQA]: "The client info was empty",
        [kn]: "Token cannot be parsed",
        [GQA]: "The token is null or empty",
        [mC]: "Endpoints cannot be resolved",
        [ZQA]: "Network request failed",
        [YQA]: "Could not retrieve endpoints. Check your authority and verify the .well-known/openid-configuration endpoint returns the required endpoints.",
        [JQA]: "The hash parameters could not be deserialized",
        [uT]: "State was not the expected format",
        [XQA]: "State mismatch error",
        [bn]: "State not found",
        [IQA]: "Nonce mismatch error",
        [Hu]: "Max Age was requested and the ID token is missing the auth_time variable. auth_time is an optional claim and is not enabled by default - it must be enabled. See https://aka.ms/msaljs/optional-claims for more information.",
        [WQA]: "Max Age is set to 0, or too much time has elapsed since the last end-user authentication.",
        [_MA]: "The cache contains multiple tokens satisfying the requirements. Call AcquireToken again providing more requirements such as authority or account.",
        [jMA]: "The cache contains multiple accounts satisfying the given parameters. Please pass more info to obtain the correct account",
        [KQA]: "The cache contains multiple appMetadata satisfying the given parameters. Please pass more info to obtain the correct appMetadata",
        [VQA]: "Token request cannot be made without authorization code or refresh token.",
        [HQA]: "Cannot remove null or empty scope from ScopeSet",
        [DQA]: "Cannot append ScopeSet",
        [fn]: "Empty input ScopeSet cannot be processed",
        [TMA]: "Caller has cancelled token endpoint polling during device code flow by setting DeviceCodeRequest.cancel = true.",
        [PMA]: "Device code is expired.",
        [SMA]: "Device code stopped polling for unknown reasons.",
        [Du]: "Please pass an account object, silent flow is not supported without account information",
        [FQA]: "Cache record object was null or undefined.",
        [Fu]: "Invalid environment when attempting to create cache entry",
        [xMA]: "No account found in cache for given key.",
        [hn]: "No crypto object detected.",
        [yMA]: "Unexpected credential type.",
        [vMA]: "Client assertion must meet requirements described in https://tools.ietf.org/html/rfc7515",
        [kMA]: "Client credential (secret, certificate, or assertion) must not be empty when creating a confidential client. An application should at most have one credential",
        [Eu]: "Cannot return token from cache because it must be refreshed. This may be due to one of the following reasons: forceRefresh parameter is set to true, claims have been requested, there is no cached access token or it is expired.",
        [bMA]: "User defined timeout for device code polling reached",
        [EQA]: "Cannot generate a POP jwt if the token_claims are not populated",
        [zQA]: "Server response does not contain an authorization code to proceed",
        [fMA]: "Could not remove the credential's binding key from storage.",
        [CQA]: "The provided authority does not support logout",
        [$QA]: "A keyId value is missing from the requested bound token's cache record and is required to match the token to it's stored binding key.",
        [hMA]: "No network connectivity. Check your internet connection.",
        [gMA]: "User cancelled the flow.",
        [uMA]: "A tenant id - not common, organizations, or consumers - must be specified when using the client_credentials flow.",
        [T8]: "This method has not been implemented",
        [mMA]: "The nested app auth bridge is disabled"
    }, Se1 = {
        clientInfoDecodingError: {
            code: vn,
            desc: j6[vn]
        },
        clientInfoEmptyError: {
            code: BQA,
            desc: j6[BQA]
        },
        tokenParsingError: {
            code: kn,
            desc: j6[kn]
        },
        nullOrEmptyToken: {
            code: GQA,
            desc: j6[GQA]
        },
        endpointResolutionError: {
            code: mC,
            desc: j6[mC]
        },
        networkError: {
            code: ZQA,
            desc: j6[ZQA]
        },
        unableToGetOpenidConfigError: {
            code: YQA,
            desc: j6[YQA]
        },
        hashNotDeserialized: {
            code: JQA,
            desc: j6[JQA]
        },
        invalidStateError: {
            code: uT,
            desc: j6[uT]
        },
        stateMismatchError: {
            code: XQA,
            desc: j6[XQA]
        },
        stateNotFoundError: {
            code: bn,
            desc: j6[bn]
        },
        nonceMismatchError: {
            code: IQA,
            desc: j6[IQA]
        },
        authTimeNotFoundError: {
            code: Hu,
            desc: j6[Hu]
        },
        maxAgeTranspired: {
            code: WQA,
            desc: j6[WQA]
        },
        multipleMatchingTokens: {
            code: _MA,
            desc: j6[_MA]
        },
        multipleMatchingAccounts: {
            code: jMA,
            desc: j6[jMA]
        },
        multipleMatchingAppMetadata: {
            code: KQA,
            desc: j6[KQA]
        },
        tokenRequestCannotBeMade: {
            code: VQA,
            desc: j6[VQA]
        },
        removeEmptyScopeError: {
            code: HQA,
            desc: j6[HQA]
        },
        appendScopeSetError: {
            code: DQA,
            desc: j6[DQA]
        },
        emptyInputScopeSetError: {
            code: fn,
            desc: j6[fn]
        },
        DeviceCodePollingCancelled: {
            code: TMA,
            desc: j6[TMA]
        },
        DeviceCodeExpired: {
            code: PMA,
            desc: j6[PMA]
        },
        DeviceCodeUnknownError: {
            code: SMA,
            desc: j6[SMA]
        },
        NoAccountInSilentRequest: {
            code: Du,
            desc: j6[Du]
        },
        invalidCacheRecord: {
            code: FQA,
            desc: j6[FQA]
        },
        invalidCacheEnvironment: {
            code: Fu,
            desc: j6[Fu]
        },
        noAccountFound: {
            code: xMA,
            desc: j6[xMA]
        },
        noCryptoObj: {
            code: hn,
            desc: j6[hn]
        },
        unexpectedCredentialType: {
            code: yMA,
            desc: j6[yMA]
        },
        invalidAssertion: {
            code: vMA,
            desc: j6[vMA]
        },
        invalidClientCredential: {
            code: kMA,
            desc: j6[kMA]
        },
        tokenRefreshRequired: {
            code: Eu,
            desc: j6[Eu]
        },
        userTimeoutReached: {
            code: bMA,
            desc: j6[bMA]
        },
        tokenClaimsRequired: {
            code: EQA,
            desc: j6[EQA]
        },
        noAuthorizationCodeFromServer: {
            code: zQA,
            desc: j6[zQA]
        },
        bindingKeyNotRemovedError: {
            code: fMA,
            desc: j6[fMA]
        },
        logoutNotSupported: {
            code: CQA,
            desc: j6[CQA]
        },
        keyIdMissing: {
            code: $QA,
            desc: j6[$QA]
        },
        noNetworkConnectivity: {
            code: hMA,
            desc: j6[hMA]
        },
        userCanceledError: {
            code: gMA,
            desc: j6[gMA]
        },
        missingTenantIdError: {
            code: uMA,
            desc: j6[uMA]
        },
        nestedAppAuthBridgeDisabled: {
            code: mMA,
            desc: j6[mMA]
        }
    };
    gn = class gn extends _6 {
        constructor(A, Q) {
            super(A, Q ? `${j6[A]}: ${Q}` : j6[A]);
            this.name = "ClientAuthError", Object.setPrototypeOf(this, gn.prototype)
        }
    }
});

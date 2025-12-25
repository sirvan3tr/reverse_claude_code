var dn = O(() => {
    JR();
    $u(); /*! @azure/msal-common v15.13.1 2025-10-29 */
    nJ = {
        [UQA]: "A redirect URI is required for all calls, and none has been set.",
        [dMA]: "Could not parse the given claims request object.",
        [wQA]: "Authority URIs must use https.  Please see here for valid authority configuration options: https://docs.microsoft.com/en-us/azure/active-directory/develop/msal-js-initializing-client-applications#configuration-options",
        [pv]: "URL could not be parsed into appropriate segments.",
        [qQA]: "URL was empty or null.",
        [NQA]: "Scopes cannot be passed as null, undefined or empty array because they are required to obtain an access token.",
        [un]: "Given claims parameter must be a stringified JSON object.",
        [LQA]: "Token request was empty and not found in cache.",
        [OQA]: "The logout request was null or undefined.",
        [pMA]: 'code_challenge_method passed is invalid. Valid values are "plain" and "S256".',
        [MQA]: "Both params: code_challenge and code_challenge_method are to be passed if to be sent in the request",
        [mn]: "Invalid cloudDiscoveryMetadata provided. Must be a stringified JSON object containing tenant_discovery_endpoint and metadata fields",
        [RQA]: "Invalid authorityMetadata provided. Must by a stringified JSON object containing authorization_endpoint, token_endpoint, issuer fields.",
        [_QA]: "The provided authority is not a trusted authority. Please include this authority in the knownAuthorities config parameter.",
        [Cu]: "Missing sshJwk in SSH certificate request. A stringified JSON Web Key is required when using the SSH authentication scheme.",
        [cMA]: "Missing sshKid in SSH certificate request. A string that uniquely identifies the public SSH key is required when using the SSH authentication scheme.",
        [lMA]: "Unable to find an authentication header containing server nonce. Either the Authentication-Info or WWW-Authenticate headers must be present in order to obtain a server nonce.",
        [iMA]: "Invalid authentication header provided",
        [nMA]: "Cannot set OIDCOptions parameter. Please change the protocol mode to OIDC or use a non-Microsoft authority.",
        [aMA]: "Cannot set allowPlatformBroker parameter to true when not in AAD protocol mode.",
        [oMA]: "Authority mismatch error. Authority provided in login request or PublicClientApplication config does not match the environment of the provided account. Please use a matching account or make an interactive request to login to this authority.",
        [sMA]: "Invalid authorize post body parameters provided. If you are using authorizePostBodyParameters, the request method must be POST. Please check the request method and parameters.",
        [rMA]: "Invalid request method for EAR protocol mode. The request method cannot be GET when using EAR protocol mode. Please change the request method to POST."
    }, ye1 = {
        redirectUriNotSet: {
            code: UQA,
            desc: nJ[UQA]
        },
        claimsRequestParsingError: {
            code: dMA,
            desc: nJ[dMA]
        },
        authorityUriInsecure: {
            code: wQA,
            desc: nJ[wQA]
        },
        urlParseError: {
            code: pv,
            desc: nJ[pv]
        },
        urlEmptyError: {
            code: qQA,
            desc: nJ[qQA]
        },
        emptyScopesError: {
            code: NQA,
            desc: nJ[NQA]
        },
        invalidClaimsRequest: {
            code: un,
            desc: nJ[un]
        },
        tokenRequestEmptyError: {
            code: LQA,
            desc: nJ[LQA]
        },
        logoutRequestEmptyError: {
            code: OQA,
            desc: nJ[OQA]
        },
        invalidCodeChallengeMethod: {
            code: pMA,
            desc: nJ[pMA]
        },
        invalidCodeChallengeParams: {
            code: MQA,
            desc: nJ[MQA]
        },
        invalidCloudDiscoveryMetadata: {
            code: mn,
            desc: nJ[mn]
        },
        invalidAuthorityMetadata: {
            code: RQA,
            desc: nJ[RQA]
        },
        untrustedAuthority: {
            code: _QA,
            desc: nJ[_QA]
        },
        missingSshJwk: {
            code: Cu,
            desc: nJ[Cu]
        },
        missingSshKid: {
            code: cMA,
            desc: nJ[cMA]
        },
        missingNonceAuthenticationHeader: {
            code: lMA,
            desc: nJ[lMA]
        },
        invalidAuthenticationHeader: {
            code: iMA,
            desc: nJ[iMA]
        },
        cannotSetOIDCOptions: {
            code: nMA,
            desc: nJ[nMA]
        },
        cannotAllowPlatformBroker: {
            code: aMA,
            desc: nJ[aMA]
        },
        authorityMismatch: {
            code: oMA,
            desc: nJ[oMA]
        },
        invalidAuthorizePostBodyParameters: {
            code: sMA,
            desc: nJ[sMA]
        },
        invalidRequestMethodForEAR: {
            code: rMA,
            desc: nJ[rMA]
        }
    };
    jXA = class jXA extends _6 {
        constructor(A) {
            super(A, nJ[A]);
            this.name = "ClientConfigurationError", Object.setPrototypeOf(this, jXA.prototype)
        }
    }
});

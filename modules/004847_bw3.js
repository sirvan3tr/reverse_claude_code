function bw3(A, Q, B, G) {
    let Z = Q.correlationId,
        Y = new Map;
    yQA(Y, Q.embeddedClientId || Q.extraQueryParameters?.[iv] || A.clientId);
    let J = [...Q.scopes || [], ...Q.extraScopesToConsent || []];
    if (xQA(Y, J, !0, A.authority.options.OIDCOptions?.defaultScopes), vQA(Y, Q.redirectUri), bQA(Y, Z), SA0(Y, Q.responseMode), fQA(Y), Q.prompt) kA0(Y, Q.prompt), G?.addFields({
        prompt: Q.prompt
    }, Z);
    if (Q.domainHint) vA0(Y, Q.domainHint), G?.addFields({
        domainHintFromRequest: !0
    }, Z);
    if (Q.prompt !== xn.SELECT_ACCOUNT) {
        if (Q.sid && Q.prompt === xn.NONE) B.verbose("createAuthCodeUrlQueryString: Prompt is none, adding sid from request"), xB1(Y, Q.sid), G?.addFields({
            sidFromRequest: !0
        }, Z);
        else if (Q.account) {
            let X = uw3(Q.account),
                I = mw3(Q.account);
            if (I && Q.domainHint) B.warning('AuthorizationCodeClient.createAuthCodeUrlQueryString: "domainHint" param is set, skipping opaque "login_hint" claim. Please consider not passing domainHint'), I = null;
            if (I) {
                B.verbose("createAuthCodeUrlQueryString: login_hint claim present on account"), kXA(Y, I), G?.addFields({
                    loginHintFromClaim: !0
                }, Z);
                try {
                    let W = cv(Q.account.homeAccountId);
                    wu(Y, W)
                } catch (W) {
                    B.verbose("createAuthCodeUrlQueryString: Could not parse home account ID for CCS Header")
                }
            } else if (X && Q.prompt === xn.NONE) {
                B.verbose("createAuthCodeUrlQueryString: Prompt is none, adding sid from account"), xB1(Y, X), G?.addFields({
                    sidFromClaim: !0
                }, Z);
                try {
                    let W = cv(Q.account.homeAccountId);
                    wu(Y, W)
                } catch (W) {
                    B.verbose("createAuthCodeUrlQueryString: Could not parse home account ID for CCS Header")
                }
            } else if (Q.loginHint) B.verbose("createAuthCodeUrlQueryString: Adding login_hint from request"), kXA(Y, Q.loginHint), ln(Y, Q.loginHint), G?.addFields({
                loginHintFromRequest: !0
            }, Z);
            else if (Q.account.username) {
                B.verbose("createAuthCodeUrlQueryString: Adding login_hint from account"), kXA(Y, Q.account.username), G?.addFields({
                    loginHintFromUpn: !0
                }, Z);
                try {
                    let W = cv(Q.account.homeAccountId);
                    wu(Y, W)
                } catch (W) {
                    B.verbose("createAuthCodeUrlQueryString: Could not parse home account ID for CCS Header")
                }
            }
        } else if (Q.loginHint) B.verbose("createAuthCodeUrlQueryString: No account, adding login_hint from request"), kXA(Y, Q.loginHint), ln(Y, Q.loginHint), G?.addFields({
            loginHintFromRequest: !0
        }, Z)
    } else B.verbose("createAuthCodeUrlQueryString: Prompt is select_account, ignoring account hints");
    if (Q.nonce) bA0(Y, Q.nonce);
    if (Q.state) IRA(Y, Q.state);
    if (Q.claims || A.clientCapabilities && A.clientCapabilities.length > 0) kQA(Y, Q.claims, A.clientCapabilities);
    if (Q.embeddedClientId) Nu(Y, A.clientId, A.redirectUri);
    if (A.instanceAware && (!Q.extraQueryParameters || !Object.keys(Q.extraQueryParameters).includes(yXA))) DRA(Y);
    return Y
}


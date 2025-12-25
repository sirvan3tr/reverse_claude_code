async function YIQ() {
    if (b1().oauthAccount || !zB()) return !1;
    let Q = d6();
    if (Q?.accessToken) {
        let B = await a5A(Q.accessToken);
        if (B) return hO1({
            accountUuid: B.account.uuid,
            emailAddress: B.account.email,
            organizationUuid: B.organization.uuid,
            displayName: B.account.display_name || void 0,
            hasExtraUsageEnabled: B.organization.has_extra_usage_enabled ?? !1
        }), !0
    }
    return !1
}


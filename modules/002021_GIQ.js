async function GIQ(A) {
    let Q = await SQ.get(D9().ROLES_URL, {
        headers: {
            Authorization: `Bearer ${A}`
        }
    });
    if (Q.status !== 200) throw Error(`Failed to fetch user roles: ${Q.statusText}`);
    let B = Q.data;
    if (!b1().oauthAccount) throw Error("OAuth account information not found in config");
    d0((Z) => ({
        ...Z,
        oauthAccount: Z.oauthAccount ? {
            ...Z.oauthAccount,
            organizationRole: B.organization_role,
            workspaceRole: B.workspace_role,
            organizationName: B.organization_name
        } : Z.oauthAccount
    })), n("tengu_oauth_roles_stored", {
        org_role: B.organization_role
    })
}

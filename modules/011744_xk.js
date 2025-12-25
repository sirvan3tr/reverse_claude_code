function xk() {
    if (VK9 !== null) return VK9;
    if (!zB()) return !1;
    let A = O6();
    if (A === "max" || A === "pro") return !0;
    let B = b1().oauthAccount?.organizationRole;
    return !!B && ["admin", "billing", "owner", "primary_owner"].includes(B)
}


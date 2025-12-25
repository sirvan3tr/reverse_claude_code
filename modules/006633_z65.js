function z65(A, Q) {
    return A.replace(/\$\{user_config\.([^}]+)\}/g, (B, G) => {
        let Z = Q[G];
        if (Z === void 0) throw Error(`Missing required user configuration value: ${G}. This should have been validated before variable substitution.`);
        return String(Z)
    })
}


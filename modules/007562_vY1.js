function vY1(A) {
    return Object.keys(A.shellSettings).length > 0 || Object.keys(A.envVars).length > 0 || A.hasHooks
}


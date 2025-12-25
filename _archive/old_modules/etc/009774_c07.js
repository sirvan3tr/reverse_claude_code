function c07(A) {
    g6("reg", ["add", `${oe2}`, "/ve", "/t", "REG_SZ", "/d", A, "/f"]).then((Q) => {
        if (Q.code === 0) k(`[Claude in Chrome] Registered Chrome native host in Windows registry: ${oe2}\\${JV1}`);
        else k(`[Claude in Chrome] Failed to register Chrome native host in Windows registry: ${Q.stderr}`)
    })
}

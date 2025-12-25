async function $00(A = ej3) {
    let {
        stdout: Q
    } = await A("reg", ["QUERY", " HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\Shell\\Associations\\UrlAssociations\\http\\UserChoice", "/v", "ProgId"]), B = /ProgId\s*REG_SZ\s*(?<id>\S+)/.exec(Q);
    if (!B) throw new C00(`Cannot find Windows browser in stdout: ${JSON.stringify(Q)}`);
    let {
        id: G
    } = B.groups, Z = AT3[G];
    if (!Z) throw new C00(`Unknown browser ID: ${G}`);
    return Z
}

async function K65(A, Q, B) {
    if (k(`Downloading MCPB from ${A}`), B) B(`Downloading ${A}...`);
    try {
        let G = await SQ.get(A, {
                timeout: 120000,
                responseType: "arraybuffer",
                maxRedirects: 5,
                onDownloadProgress: (Y) => {
                    if (Y.total && B) {
                        let J = Math.round(Y.loaded / Y.total * 100);
                        B(`Downloading... ${J}%`)
                    }
                }
            }),
            Z = new Uint8Array(G.data);
        if (v62(Q, Buffer.from(Z)), k(`Downloaded ${Z.length} bytes to ${Q}`), B) B("Download complete");
        return Z
    } catch (G) {
        let Z = G instanceof Error ? G.message : String(G),
            Y = Error(`Failed to download MCPB file from ${A}: ${Z}`);
        throw t(Y), Y
    }
}

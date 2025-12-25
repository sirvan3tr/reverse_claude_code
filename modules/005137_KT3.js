async function KT3() {
    let A = await F00(),
        Q = String.raw`(Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\Shell\Associations\UrlAssociations\http\UserChoice").ProgId`,
        B = ouB.from(Q, "utf16le").toString("base64"),
        {
            stdout: G
        } = await WT3(A, ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", B], {
            encoding: "utf8"
        }),
        Z = G.trim(),
        Y = {
            ChromeHTML: "com.google.chrome",
            BraveHTML: "com.brave.Browser",
            MSEdgeHTM: "com.microsoft.edge",
            FirefoxURL: "org.mozilla.firefox"
        };
    return Y[Z] ? {
        id: Y[Z]
    } : {}
}


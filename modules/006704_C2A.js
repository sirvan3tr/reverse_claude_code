async function C2A(A, Q) {
    let B = jA(),
        G = da();
    B.mkdirSync(G);
    let Z = s65(A),
        Y = H3(G, Z),
        J = !1;
    try {
        if (k(`Caching plugin from source: ${JSON.stringify(A)} to temporary path ${Y}`), J = !0, typeof A === "string") await r65(A, Y);
        else switch (A.source) {
            case "npm":
                await n65(A.package, Y);
                break;
            case "github":
                await o65(A.repo, Y, A.ref);
                break;
            case "url":
                await K82(A.url, Y, A.ref);
                break;
            case "pip":
                throw Error("Python package plugins are not yet supported");
            default:
                throw Error("Unsupported plugin source type")
        }
    } catch (H) {
        if (J && B.existsSync(Y)) {
            k(`Cleaning up failed installation at ${Y}`);
            try {
                B.rmSync(Y, {
                    recursive: !0,
                    force: !0
                })
            } catch (D) {
                k(`Failed to clean up installation: ${D}`, {
                    level: "error"
                })
            }
        }
        throw H
    }
    let X = H3(Y, ".claude-plugin", "plugin.json"),
        I = H3(Y, "plugin.json"),
        W;
    if (B.existsSync(X)) try {
        let H = B.readFileSync(X, {
                encoding: "utf-8"
            }),
            D = JSON.parse(H),
            F = nBA.safeParse(D);
        if (F.success) W = F.data;
        else {
            let E = F.error.errors.map((z) => `${z.path.join(".")}: ${z.message}`).join(", ");
            throw k(`Invalid manifest at ${X}: ${E}`, {
                level: "error"
            }), Error(`Plugin has an invalid manifest file at ${X}. Validation errors: ${E}`)
        }
    } catch (H) {
        if (H instanceof Error && H.message.includes("invalid manifest file")) throw H;
        let D = H instanceof Error ? H.message : String(H);
        throw k(`Failed to parse manifest at ${X}: ${D}`, {
            level: "error"
        }), Error(`Plugin has a corrupt manifest file at ${X}. JSON parse error: ${D}`)
    } else if (B.existsSync(I)) try {
        let H = B.readFileSync(I, {
                encoding: "utf-8"
            }),
            D = JSON.parse(H),
            F = nBA.safeParse(D);
        if (F.success) W = F.data;
        else {
            let E = F.error.errors.map((z) => `${z.path.join(".")}: ${z.message}`).join(", ");
            throw k(`Invalid legacy manifest at ${I}: ${E}`, {
                level: "error"
            }), Error(`Plugin has an invalid manifest file at ${I}. Validation errors: ${E}`)
        }
    } catch (H) {
        if (H instanceof Error && H.message.includes("invalid manifest file")) throw H;
        let D = H instanceof Error ? H.message : String(H);
        throw k(`Failed to parse legacy manifest at ${I}: ${D}`, {
            level: "error"
        }), Error(`Plugin has a corrupt manifest file at ${I}. JSON parse error: ${D}`)
    } else W = Q?.manifest || {
        name: Z,
        description: `Plugin cached from ${typeof A==="string"?A:A.source}`
    };
    let K = W.name.replace(/[^a-zA-Z0-9-_]/g, "-"),
        V = H3(G, K);
    if (B.existsSync(V)) k(`Removing old cached version at ${V}`), B.rmSync(V, {
        recursive: !0,
        force: !0
    });
    return B.renameSync(Y, V), k(`Successfully cached plugin ${W.name} to ${V}`), {
        path: V,
        manifest: W
    }
}


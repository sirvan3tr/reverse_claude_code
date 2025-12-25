async function NP5(A) {
    try {
        await Vg();
        let Q = wP5();
        if (Q.error) return {
            success: !1,
            error: "Authentication required for remote settings",
            skipRetry: !0
        };
        let B = $P5(),
            G = {
                ...Q.headers,
                "User-Agent": ZW()
            };
        if (A) G["If-None-Match"] = `"${A}"`;
        let Z = await SQ.get(B, {
            headers: G,
            timeout: EP5,
            validateStatus: (X) => X === 200 || X === 304 || X === 404
        });
        if (Z.status === 304) return k("Remote settings: Using cached settings (304)"), {
            success: !0,
            settings: null,
            checksum: A
        };
        if (Z.status === 404) return k("Remote settings: No settings found (404)"), {
            success: !0,
            settings: {},
            checksum: void 0
        };
        let Y = tO2.safeParse(Z.data);
        if (!Y.success) return k(`Remote settings: Invalid response format - ${Y.error.message}`), {
            success: !1,
            error: "Invalid remote settings format"
        };
        let J = Hm.safeParse(Y.data.settings);
        if (!J.success) return k(`Remote settings: Settings validation failed - ${J.error.message}`), {
            success: !1,
            error: "Invalid settings structure"
        };
        return k("Remote settings: Fetched successfully"), {
            success: !0,
            settings: J.data,
            checksum: Y.data.checksum
        }
    } catch (Q) {
        if (SQ.isAxiosError(Q)) {
            let B = Q;
            if (B.response?.status === 404) return {
                success: !0,
                settings: {},
                checksum: ""
            };
            if (B.response?.status === 401 || B.response?.status === 403) return {
                success: !1,
                error: "Not authorized for remote settings",
                skipRetry: !0
            };
            if (B.code === "ECONNABORTED") return {
                success: !1,
                error: "Remote settings request timeout"
            };
            if (B.code === "ECONNREFUSED" || B.code === "ENOTFOUND") return {
                success: !1,
                error: "Cannot connect to server"
            }
        }
        return {
            success: !1,
            error: Q instanceof Error ? Q.message : "Unknown error"
        }
    }
}


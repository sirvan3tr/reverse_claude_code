var Bc, NE1, g8A, fq9 = (A) => {
        let Q = VX.join(Bc, "Library");
        return {
            data: VX.join(Q, "Application Support", A),
            config: VX.join(Q, "Preferences", A),
            cache: VX.join(Q, "Caches", A),
            log: VX.join(Q, "Logs", A),
            temp: VX.join(NE1, A)
        }
    },
    hq9 = (A) => {
        let Q = g8A.APPDATA || VX.join(Bc, "AppData", "Roaming"),
            B = g8A.LOCALAPPDATA || VX.join(Bc, "AppData", "Local");
        return {
            data: VX.join(B, A, "Data"),
            config: VX.join(Q, A, "Config"),
            cache: VX.join(B, A, "Cache"),
            log: VX.join(B, A, "Log"),
            temp: VX.join(NE1, A)
        }
    },
    gq9 = (A) => {
        let Q = VX.basename(Bc);
        return {
            data: VX.join(g8A.XDG_DATA_HOME || VX.join(Bc, ".local", "share"), A),
            config: VX.join(g8A.XDG_CONFIG_HOME || VX.join(Bc, ".config"), A),
            cache: VX.join(g8A.XDG_CACHE_HOME || VX.join(Bc, ".cache"), A),
            log: VX.join(g8A.XDG_STATE_HOME || VX.join(Bc, ".local", "state"), A),
            temp: VX.join(NE1, Q, A)
        }
    };

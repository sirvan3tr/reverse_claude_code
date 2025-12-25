function Ze8(A) {
    let Q = A.slice(2);
    if (Q.length === 0) return null;
    let B = Q.charCodeAt(Q.length - 1),
        G = Q.slice(0, -1),
        Z = "",
        Y = G,
        J = "";
    if (G.length > 0 && "?>=".includes(G[0])) Z = G[0], Y = G.slice(1);
    let X = Y.match(/([^0-9;:]+)$/);
    if (X) J = X[1], Y = Y.slice(0, -J.length);
    let I = Ge8(Y),
        W = I[0] ?? 1,
        K = I[1] ?? 1;
    if (B === mJ.SGR && Z === "") return {
        type: "sgr",
        params: Y
    };
    if (B === mJ.CUU) return {
        type: "cursor",
        action: {
            type: "move",
            direction: "up",
            count: W
        }
    };
    if (B === mJ.CUD) return {
        type: "cursor",
        action: {
            type: "move",
            direction: "down",
            count: W
        }
    };
    if (B === mJ.CUF) return {
        type: "cursor",
        action: {
            type: "move",
            direction: "forward",
            count: W
        }
    };
    if (B === mJ.CUB) return {
        type: "cursor",
        action: {
            type: "move",
            direction: "back",
            count: W
        }
    };
    if (B === mJ.CNL) return {
        type: "cursor",
        action: {
            type: "nextLine",
            count: W
        }
    };
    if (B === mJ.CPL) return {
        type: "cursor",
        action: {
            type: "prevLine",
            count: W
        }
    };
    if (B === mJ.CHA) return {
        type: "cursor",
        action: {
            type: "column",
            col: W
        }
    };
    if (B === mJ.CUP || B === mJ.HVP) return {
        type: "cursor",
        action: {
            type: "position",
            row: W,
            col: K
        }
    };
    if (B === mJ.VPA) return {
        type: "cursor",
        action: {
            type: "row",
            row: W
        }
    };
    if (B === mJ.ED) return {
        type: "erase",
        action: {
            type: "display",
            region: cJB[I[0] ?? 0] ?? "toEnd"
        }
    };
    if (B === mJ.EL) return {
        type: "erase",
        action: {
            type: "line",
            region: lJB[I[0] ?? 0] ?? "toEnd"
        }
    };
    if (B === mJ.ECH) return {
        type: "erase",
        action: {
            type: "chars",
            count: W
        }
    };
    if (B === mJ.SU) return {
        type: "scroll",
        action: {
            type: "up",
            count: W
        }
    };
    if (B === mJ.SD) return {
        type: "scroll",
        action: {
            type: "down",
            count: W
        }
    };
    if (B === mJ.DECSTBM) return {
        type: "scroll",
        action: {
            type: "setRegion",
            top: W,
            bottom: K
        }
    };
    if (B === mJ.SCOSC) return {
        type: "cursor",
        action: {
            type: "save"
        }
    };
    if (B === mJ.SCORC) return {
        type: "cursor",
        action: {
            type: "restore"
        }
    };
    if (B === mJ.DECSCUSR && J === " ") return {
        type: "cursor",
        action: {
            type: "style",
            ...Lc1[W] ?? Lc1[0]
        }
    };
    if (Z === "?" && (B === mJ.SM || B === mJ.RM)) {
        let V = B === mJ.SM;
        if (W === JF.CURSOR_VISIBLE) return {
            type: "cursor",
            action: V ? {
                type: "show"
            } : {
                type: "hide"
            }
        };
        if (W === JF.ALT_SCREEN_CLEAR || W === JF.ALT_SCREEN) return {
            type: "mode",
            action: {
                type: "alternateScreen",
                enabled: V
            }
        };
        if (W === JF.BRACKETED_PASTE) return {
            type: "mode",
            action: {
                type: "bracketedPaste",
                enabled: V
            }
        };
        if (W === JF.MOUSE_NORMAL) return {
            type: "mode",
            action: {
                type: "mouseTracking",
                mode: V ? "normal" : "off"
            }
        };
        if (W === JF.MOUSE_BUTTON) return {
            type: "mode",
            action: {
                type: "mouseTracking",
                mode: V ? "button" : "off"
            }
        };
        if (W === JF.MOUSE_ANY) return {
            type: "mode",
            action: {
                type: "mouseTracking",
                mode: V ? "any" : "off"
            }
        };
        if (W === JF.FOCUS_EVENTS) return {
            type: "mode",
            action: {
                type: "focusEvents",
                enabled: V
            }
        }
    }
    return {
        type: "unknown",
        sequence: A
    }
}


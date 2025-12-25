var mEB = (A, Q) => {
        if (ai(Q)) return {
            success: !0,
            data: Q.value
        };
        else {
            if (!A.common.issues.length) throw Error("Validation failed but no issues detected.");
            return {
                success: !1,
                get error() {
                    if (this._error) return this._error;
                    let B = new rU(A.common.issues);
                    return this._error = B, this._error
                }
            }
        }
    },
    m93, d93, p93, c93, l93, i93, n93, a93, o93 = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$",
    Dn1, r93, s93, t93, e93, A43, Q43, pEB = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
    B43, VT, ri, si, AJA, $0A, _LA, QJA, BJA, U0A, oi, Nv, jLA, HT, NX, GJA, kg = (A) => {
        if (A instanceof YJA) return kg(A.schema);
        else if (A instanceof FT) return kg(A.innerType());
        else if (A instanceof JJA) return [A.value];
        else if (A instanceof ti) return A.options;
        else if (A instanceof XJA) return i3.objectValues(A.enum);
        else if (A instanceof IJA) return kg(A._def.innerType);
        else if (A instanceof QJA) return [void 0];
        else if (A instanceof BJA) return [null];
        else if (A instanceof yN) return [void 0, ...kg(A.unwrap())];
        else if (A instanceof bg) return [null, ...kg(A.unwrap())];
        else if (A instanceof cA1) return kg(A.unwrap());
        else if (A instanceof KJA) return kg(A.unwrap());
        else if (A instanceof WJA) return kg(A._def.innerType);
        else return []
    },
    pA1, ZJA, Lv, TLA, PLA, w0A, eYA, YJA, JJA, ti, XJA, q0A, FT, yN, bg, IJA, WJA, SLA, I43, cA1, xLA, KJA, W43, IB, K43 = (A, Q = {
        message: `Input not instance of ${A.name}`
    }) => nEB((B) => B instanceof A, Q),
    lQ, dM, V43, H43, gH, D43, F43, E43, z43, C43, $43, U43, w43, KI, vN, kN, N0A, q43, N43, L43, ET, O43, M43, R43, _43, j43, zT, T43, P43, S43, x43, y43, v43, k43, b43 = () => lQ().optional(),
    f43 = () => dM().optional(),
    h43 = () => gH().optional(),
    g43, u43;

var Vi1 = U((MKG, pHB) => {
    var WLA = Ki1(),
        dHB = {};
    for (let A of Object.keys(WLA)) dHB[WLA[A]] = A;
    var I9 = {
        rgb: {
            channels: 3,
            labels: "rgb"
        },
        hsl: {
            channels: 3,
            labels: "hsl"
        },
        hsv: {
            channels: 3,
            labels: "hsv"
        },
        hwb: {
            channels: 3,
            labels: "hwb"
        },
        cmyk: {
            channels: 4,
            labels: "cmyk"
        },
        xyz: {
            channels: 3,
            labels: "xyz"
        },
        lab: {
            channels: 3,
            labels: "lab"
        },
        lch: {
            channels: 3,
            labels: "lch"
        },
        hex: {
            channels: 1,
            labels: ["hex"]
        },
        keyword: {
            channels: 1,
            labels: ["keyword"]
        },
        ansi16: {
            channels: 1,
            labels: ["ansi16"]
        },
        ansi256: {
            channels: 1,
            labels: ["ansi256"]
        },
        hcg: {
            channels: 3,
            labels: ["h", "c", "g"]
        },
        apple: {
            channels: 3,
            labels: ["r16", "g16", "b16"]
        },
        gray: {
            channels: 1,
            labels: ["gray"]
        }
    };
    pHB.exports = I9;
    for (let A of Object.keys(I9)) {
        if (!("channels" in I9[A])) throw Error("missing channels property: " + A);
        if (!("labels" in I9[A])) throw Error("missing channel labels property: " + A);
        if (I9[A].labels.length !== I9[A].channels) throw Error("channel and label counts mismatch: " + A);
        let {
            channels: Q,
            labels: B
        } = I9[A];
        delete I9[A].channels, delete I9[A].labels, Object.defineProperty(I9[A], "channels", {
            value: Q
        }), Object.defineProperty(I9[A], "labels", {
            value: B
        })
    }
    I9.rgb.hsl = function(A) {
        let Q = A[0] / 255,
            B = A[1] / 255,
            G = A[2] / 255,
            Z = Math.min(Q, B, G),
            Y = Math.max(Q, B, G),
            J = Y - Z,
            X, I;
        if (Y === Z) X = 0;
        else if (Q === Y) X = (B - G) / J;
        else if (B === Y) X = 2 + (G - Q) / J;
        else if (G === Y) X = 4 + (Q - B) / J;
        if (X = Math.min(X * 60, 360), X < 0) X += 360;
        let W = (Z + Y) / 2;
        if (Y === Z) I = 0;
        else if (W <= 0.5) I = J / (Y + Z);
        else I = J / (2 - Y - Z);
        return [X, I * 100, W * 100]
    };
    I9.rgb.hsv = function(A) {
        let Q, B, G, Z, Y, J = A[0] / 255,
            X = A[1] / 255,
            I = A[2] / 255,
            W = Math.max(J, X, I),
            K = W - Math.min(J, X, I),
            V = function(H) {
                return (W - H) / 6 / K + 0.5
            };
        if (K === 0) Z = 0, Y = 0;
        else {
            if (Y = K / W, Q = V(J), B = V(X), G = V(I), J === W) Z = G - B;
            else if (X === W) Z = 0.3333333333333333 + Q - G;
            else if (I === W) Z = 0.6666666666666666 + B - Q;
            if (Z < 0) Z += 1;
            else if (Z > 1) Z -= 1
        }
        return [Z * 360, Y * 100, W * 100]
    };
    I9.rgb.hwb = function(A) {
        let Q = A[0],
            B = A[1],
            G = A[2],
            Z = I9.rgb.hsl(A)[0],
            Y = 0.00392156862745098 * Math.min(Q, Math.min(B, G));
        return G = 1 - 0.00392156862745098 * Math.max(Q, Math.max(B, G)), [Z, Y * 100, G * 100]
    };
    I9.rgb.cmyk = function(A) {
        let Q = A[0] / 255,
            B = A[1] / 255,
            G = A[2] / 255,
            Z = Math.min(1 - Q, 1 - B, 1 - G),
            Y = (1 - Q - Z) / (1 - Z) || 0,
            J = (1 - B - Z) / (1 - Z) || 0,
            X = (1 - G - Z) / (1 - Z) || 0;
        return [Y * 100, J * 100, X * 100, Z * 100]
    };

    function Y03(A, Q) {
        return (A[0] - Q[0]) ** 2 + (A[1] - Q[1]) ** 2 + (A[2] - Q[2]) ** 2
    }
    I9.rgb.keyword = function(A) {
        let Q = dHB[A];
        if (Q) return Q;
        let B = 1 / 0,
            G;
        for (let Z of Object.keys(WLA)) {
            let Y = WLA[Z],
                J = Y03(A, Y);
            if (J < B) B = J, G = Z
        }
        return G
    };
    I9.keyword.rgb = function(A) {
        return WLA[A]
    };
    I9.rgb.xyz = function(A) {
        let Q = A[0] / 255,
            B = A[1] / 255,
            G = A[2] / 255;
        Q = Q > 0.04045 ? ((Q + 0.055) / 1.055) ** 2.4 : Q / 12.92, B = B > 0.04045 ? ((B + 0.055) / 1.055) ** 2.4 : B / 12.92, G = G > 0.04045 ? ((G + 0.055) / 1.055) ** 2.4 : G / 12.92;
        let Z = Q * 0.4124 + B * 0.3576 + G * 0.1805,
            Y = Q * 0.2126 + B * 0.7152 + G * 0.0722,
            J = Q * 0.0193 + B * 0.1192 + G * 0.9505;
        return [Z * 100, Y * 100, J * 100]
    };
    I9.rgb.lab = function(A) {
        let Q = I9.rgb.xyz(A),
            B = Q[0],
            G = Q[1],
            Z = Q[2];
        B /= 95.047, G /= 100, Z /= 108.883, B = B > 0.008856 ? B ** 0.3333333333333333 : 7.787 * B + 0.13793103448275862, G = G > 0.008856 ? G ** 0.3333333333333333 : 7.787 * G + 0.13793103448275862, Z = Z > 0.008856 ? Z ** 0.3333333333333333 : 7.787 * Z + 0.13793103448275862;
        let Y = 116 * G - 16,
            J = 500 * (B - G),
            X = 200 * (G - Z);
        return [Y, J, X]
    };
    I9.hsl.rgb = function(A) {
        let Q = A[0] / 360,
            B = A[1] / 100,
            G = A[2] / 100,
            Z, Y, J;
        if (B === 0) return J = G * 255, [J, J, J];
        if (G < 0.5) Z = G * (1 + B);
        else Z = G + B - G * B;
        let X = 2 * G - Z,
            I = [0, 0, 0];
        for (let W = 0; W < 3; W++) {
            if (Y = Q + 0.3333333333333333 * -(W - 1), Y < 0) Y++;
            if (Y > 1) Y--;
            if (6 * Y < 1) J = X + (Z - X) * 6 * Y;
            else if (2 * Y < 1) J = Z;
            else if (3 * Y < 2) J = X + (Z - X) * (0.6666666666666666 - Y) * 6;
            else J = X;
            I[W] = J * 255
        }
        return I
    };
    I9.hsl.hsv = function(A) {
        let Q = A[0],
            B = A[1] / 100,
            G = A[2] / 100,
            Z = B,
            Y = Math.max(G, 0.01);
        G *= 2, B *= G <= 1 ? G : 2 - G, Z *= Y <= 1 ? Y : 2 - Y;
        let J = (G + B) / 2,
            X = G === 0 ? 2 * Z / (Y + Z) : 2 * B / (G + B);
        return [Q, X * 100, J * 100]
    };
    I9.hsv.rgb = function(A) {
        let Q = A[0] / 60,
            B = A[1] / 100,
            G = A[2] / 100,
            Z = Math.floor(Q) % 6,
            Y = Q - Math.floor(Q),
            J = 255 * G * (1 - B),
            X = 255 * G * (1 - B * Y),
            I = 255 * G * (1 - B * (1 - Y));
        switch (G *= 255, Z) {
            case 0:
                return [G, I, J];
            case 1:
                return [X, G, J];
            case 2:
                return [J, G, I];
            case 3:
                return [J, X, G];
            case 4:
                return [I, J, G];
            case 5:
                return [G, J, X]
        }
    };
    I9.hsv.hsl = function(A) {
        let Q = A[0],
            B = A[1] / 100,
            G = A[2] / 100,
            Z = Math.max(G, 0.01),
            Y, J;
        J = (2 - B) * G;
        let X = (2 - B) * Z;
        return Y = B * Z, Y /= X <= 1 ? X : 2 - X, Y = Y || 0, J /= 2, [Q, Y * 100, J * 100]
    };
    I9.hwb.rgb = function(A) {
        let Q = A[0] / 360,
            B = A[1] / 100,
            G = A[2] / 100,
            Z = B + G,
            Y;
        if (Z > 1) B /= Z, G /= Z;
        let J = Math.floor(6 * Q),
            X = 1 - G;
        if (Y = 6 * Q - J, (J & 1) !== 0) Y = 1 - Y;
        let I = B + Y * (X - B),
            W, K, V;
        switch (J) {
            default:
            case 6:
            case 0:
                W = X, K = I, V = B;
                break;
            case 1:
                W = I, K = X, V = B;
                break;
            case 2:
                W = B, K = X, V = I;
                break;
            case 3:
                W = B, K = I, V = X;
                break;
            case 4:
                W = I, K = B, V = X;
                break;
            case 5:
                W = X, K = B, V = I;
                break
        }
        return [W * 255, K * 255, V * 255]
    };
    I9.cmyk.rgb = function(A) {
        let Q = A[0] / 100,
            B = A[1] / 100,
            G = A[2] / 100,
            Z = A[3] / 100,
            Y = 1 - Math.min(1, Q * (1 - Z) + Z),
            J = 1 - Math.min(1, B * (1 - Z) + Z),
            X = 1 - Math.min(1, G * (1 - Z) + Z);
        return [Y * 255, J * 255, X * 255]
    };
    I9.xyz.rgb = function(A) {
        let Q = A[0] / 100,
            B = A[1] / 100,
            G = A[2] / 100,
            Z, Y, J;
        return Z = Q * 3.2406 + B * -1.5372 + G * -0.4986, Y = Q * -0.9689 + B * 1.8758 + G * 0.0415, J = Q * 0.0557 + B * -0.204 + G * 1.057, Z = Z > 0.0031308 ? 1.055 * Z ** 0.4166666666666667 - 0.055 : Z * 12.92, Y = Y > 0.0031308 ? 1.055 * Y ** 0.4166666666666667 - 0.055 : Y * 12.92, J = J > 0.0031308 ? 1.055 * J ** 0.4166666666666667 - 0.055 : J * 12.92, Z = Math.min(Math.max(0, Z), 1), Y = Math.min(Math.max(0, Y), 1), J = Math.min(Math.max(0, J), 1), [Z * 255, Y * 255, J * 255]
    };
    I9.xyz.lab = function(A) {
        let Q = A[0],
            B = A[1],
            G = A[2];
        Q /= 95.047, B /= 100, G /= 108.883, Q = Q > 0.008856 ? Q ** 0.3333333333333333 : 7.787 * Q + 0.13793103448275862, B = B > 0.008856 ? B ** 0.3333333333333333 : 7.787 * B + 0.13793103448275862, G = G > 0.008856 ? G ** 0.3333333333333333 : 7.787 * G + 0.13793103448275862;
        let Z = 116 * B - 16,
            Y = 500 * (Q - B),
            J = 200 * (B - G);
        return [Z, Y, J]
    };
    I9.lab.xyz = function(A) {
        let Q = A[0],
            B = A[1],
            G = A[2],
            Z, Y, J;
        Y = (Q + 16) / 116, Z = B / 500 + Y, J = Y - G / 200;
        let X = Y ** 3,
            I = Z ** 3,
            W = J ** 3;
        return Y = X > 0.008856 ? X : (Y - 0.13793103448275862) / 7.787, Z = I > 0.008856 ? I : (Z - 0.13793103448275862) / 7.787, J = W > 0.008856 ? W : (J - 0.13793103448275862) / 7.787, Z *= 95.047, Y *= 100, J *= 108.883, [Z, Y, J]
    };
    I9.lab.lch = function(A) {
        let Q = A[0],
            B = A[1],
            G = A[2],
            Z;
        if (Z = Math.atan2(G, B) * 360 / 2 / Math.PI, Z < 0) Z += 360;
        let J = Math.sqrt(B * B + G * G);
        return [Q, J, Z]
    };
    I9.lch.lab = function(A) {
        let Q = A[0],
            B = A[1],
            Z = A[2] / 360 * 2 * Math.PI,
            Y = B * Math.cos(Z),
            J = B * Math.sin(Z);
        return [Q, Y, J]
    };
    I9.rgb.ansi16 = function(A, Q = null) {
        let [B, G, Z] = A, Y = Q === null ? I9.rgb.hsv(A)[2] : Q;
        if (Y = Math.round(Y / 50), Y === 0) return 30;
        let J = 30 + (Math.round(Z / 255) << 2 | Math.round(G / 255) << 1 | Math.round(B / 255));
        if (Y === 2) J += 60;
        return J
    };
    I9.hsv.ansi16 = function(A) {
        return I9.rgb.ansi16(I9.hsv.rgb(A), A[2])
    };
    I9.rgb.ansi256 = function(A) {
        let Q = A[0],
            B = A[1],
            G = A[2];
        if (Q === B && B === G) {
            if (Q < 8) return 16;
            if (Q > 248) return 231;
            return Math.round((Q - 8) / 247 * 24) + 232
        }
        return 16 + 36 * Math.round(Q / 255 * 5) + 6 * Math.round(B / 255 * 5) + Math.round(G / 255 * 5)
    };
    I9.ansi16.rgb = function(A) {
        let Q = A % 10;
        if (Q === 0 || Q === 7) {
            if (A > 50) Q += 3.5;
            return Q = Q / 10.5 * 255, [Q, Q, Q]
        }
        let B = (~~(A > 50) + 1) * 0.5,
            G = (Q & 1) * B * 255,
            Z = (Q >> 1 & 1) * B * 255,
            Y = (Q >> 2 & 1) * B * 255;
        return [G, Z, Y]
    };
    I9.ansi256.rgb = function(A) {
        if (A >= 232) {
            let Y = (A - 232) * 10 + 8;
            return [Y, Y, Y]
        }
        A -= 16;
        let Q, B = Math.floor(A / 36) / 5 * 255,
            G = Math.floor((Q = A % 36) / 6) / 5 * 255,
            Z = Q % 6 / 5 * 255;
        return [B, G, Z]
    };
    I9.rgb.hex = function(A) {
        let B = (((Math.round(A[0]) & 255) << 16) + ((Math.round(A[1]) & 255) << 8) + (Math.round(A[2]) & 255)).toString(16).toUpperCase();
        return "000000".substring(B.length) + B
    };
    I9.hex.rgb = function(A) {
        let Q = A.toString(16).match(/[a-f0-9]{6}|[a-f0-9]{3}/i);
        if (!Q) return [0, 0, 0];
        let B = Q[0];
        if (Q[0].length === 3) B = B.split("").map((X) => {
            return X + X
        }).join("");
        let G = parseInt(B, 16),
            Z = G >> 16 & 255,
            Y = G >> 8 & 255,
            J = G & 255;
        return [Z, Y, J]
    };
    I9.rgb.hcg = function(A) {
        let Q = A[0] / 255,
            B = A[1] / 255,
            G = A[2] / 255,
            Z = Math.max(Math.max(Q, B), G),
            Y = Math.min(Math.min(Q, B), G),
            J = Z - Y,
            X, I;
        if (J < 1) X = Y / (1 - J);
        else X = 0;
        if (J <= 0) I = 0;
        else if (Z === Q) I = (B - G) / J % 6;
        else if (Z === B) I = 2 + (G - Q) / J;
        else I = 4 + (Q - B) / J;
        return I /= 6, I %= 1, [I * 360, J * 100, X * 100]
    };
    I9.hsl.hcg = function(A) {
        let Q = A[1] / 100,
            B = A[2] / 100,
            G = B < 0.5 ? 2 * Q * B : 2 * Q * (1 - B),
            Z = 0;
        if (G < 1) Z = (B - 0.5 * G) / (1 - G);
        return [A[0], G * 100, Z * 100]
    };
    I9.hsv.hcg = function(A) {
        let Q = A[1] / 100,
            B = A[2] / 100,
            G = Q * B,
            Z = 0;
        if (G < 1) Z = (B - G) / (1 - G);
        return [A[0], G * 100, Z * 100]
    };
    I9.hcg.rgb = function(A) {
        let Q = A[0] / 360,
            B = A[1] / 100,
            G = A[2] / 100;
        if (B === 0) return [G * 255, G * 255, G * 255];
        let Z = [0, 0, 0],
            Y = Q % 1 * 6,
            J = Y % 1,
            X = 1 - J,
            I = 0;
        switch (Math.floor(Y)) {
            case 0:
                Z[0] = 1, Z[1] = J, Z[2] = 0;
                break;
            case 1:
                Z[0] = X, Z[1] = 1, Z[2] = 0;
                break;
            case 2:
                Z[0] = 0, Z[1] = 1, Z[2] = J;
                break;
            case 3:
                Z[0] = 0, Z[1] = X, Z[2] = 1;
                break;
            case 4:
                Z[0] = J, Z[1] = 0, Z[2] = 1;
                break;
            default:
                Z[0] = 1, Z[1] = 0, Z[2] = X
        }
        return I = (1 - B) * G, [(B * Z[0] + I) * 255, (B * Z[1] + I) * 255, (B * Z[2] + I) * 255]
    };
    I9.hcg.hsv = function(A) {
        let Q = A[1] / 100,
            B = A[2] / 100,
            G = Q + B * (1 - Q),
            Z = 0;
        if (G > 0) Z = Q / G;
        return [A[0], Z * 100, G * 100]
    };
    I9.hcg.hsl = function(A) {
        let Q = A[1] / 100,
            G = A[2] / 100 * (1 - Q) + 0.5 * Q,
            Z = 0;
        if (G > 0 && G < 0.5) Z = Q / (2 * G);
        else if (G >= 0.5 && G < 1) Z = Q / (2 * (1 - G));
        return [A[0], Z * 100, G * 100]
    };
    I9.hcg.hwb = function(A) {
        let Q = A[1] / 100,
            B = A[2] / 100,
            G = Q + B * (1 - Q);
        return [A[0], (G - Q) * 100, (1 - G) * 100]
    };
    I9.hwb.hcg = function(A) {
        let Q = A[1] / 100,
            G = 1 - A[2] / 100,
            Z = G - Q,
            Y = 0;
        if (Z < 1) Y = (G - Z) / (1 - Z);
        return [A[0], Z * 100, Y * 100]
    };
    I9.apple.rgb = function(A) {
        return [A[0] / 65535 * 255, A[1] / 65535 * 255, A[2] / 65535 * 255]
    };
    I9.rgb.apple = function(A) {
        return [A[0] / 255 * 65535, A[1] / 255 * 65535, A[2] / 255 * 65535]
    };
    I9.gray.rgb = function(A) {
        return [A[0] / 100 * 255, A[0] / 100 * 255, A[0] / 100 * 255]
    };
    I9.gray.hsl = function(A) {
        return [0, 0, A[0]]
    };
    I9.gray.hsv = I9.gray.hsl;
    I9.gray.hwb = function(A) {
        return [0, 100, A[0]]
    };
    I9.gray.cmyk = function(A) {
        return [0, 0, 0, A[0]]
    };
    I9.gray.lab = function(A) {
        return [A[0], 0, 0]
    };
    I9.gray.hex = function(A) {
        let Q = Math.round(A[0] / 100 * 255) & 255,
            G = ((Q << 16) + (Q << 8) + Q).toString(16).toUpperCase();
        return "000000".substring(G.length) + G
    };
    I9.rgb.gray = function(A) {
        return [(A[0] + A[1] + A[2]) / 3 / 255 * 100]
    }
});

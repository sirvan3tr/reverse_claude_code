var fbA = U((G57) => {
    function GZ9(A) {
        if (typeof A === "number") A = A.toString();
        if (typeof A !== "string") throw Error("Color should be defined as hex string");
        let Q = A.slice().replace("#", "").split("");
        if (Q.length < 3 || Q.length === 5 || Q.length > 8) throw Error("Invalid hex color: " + A);
        if (Q.length === 3 || Q.length === 4) Q = Array.prototype.concat.apply([], Q.map(function(G) {
            return [G, G]
        }));
        if (Q.length === 6) Q.push("F", "F");
        let B = parseInt(Q.join(""), 16);
        return {
            r: B >> 24 & 255,
            g: B >> 16 & 255,
            b: B >> 8 & 255,
            a: B & 255,
            hex: "#" + Q.slice(0, 6).join("")
        }
    }
    G57.getOptions = function(Q) {
        if (!Q) Q = {};
        if (!Q.color) Q.color = {};
        let B = typeof Q.margin > "u" || Q.margin === null || Q.margin < 0 ? 4 : Q.margin,
            G = Q.width && Q.width >= 21 ? Q.width : void 0,
            Z = Q.scale || 4;
        return {
            width: G,
            scale: G ? 4 : Z,
            margin: B,
            color: {
                dark: GZ9(Q.color.dark || "#000000ff"),
                light: GZ9(Q.color.light || "#ffffffff")
            },
            type: Q.type,
            rendererOpts: Q.rendererOpts || {}
        }
    };
    G57.getScale = function(Q, B) {
        return B.width && B.width >= Q + B.margin * 2 ? B.width / (Q + B.margin * 2) : B.scale
    };
    G57.getImageWidth = function(Q, B) {
        let G = G57.getScale(Q, B);
        return Math.floor((Q + B.margin * 2) * G)
    };
    G57.qrToImageData = function(Q, B, G) {
        let Z = B.modules.size,
            Y = B.modules.data,
            J = G57.getScale(Z, G),
            X = Math.floor((Z + G.margin * 2) * J),
            I = G.margin * J,
            W = [G.color.light, G.color.dark];
        for (let K = 0; K < X; K++)
            for (let V = 0; V < X; V++) {
                let H = (K * X + V) * 4,
                    D = G.color.light;
                if (K >= I && V >= I && K < X - I && V < X - I) {
                    let F = Math.floor((K - I) / J),
                        E = Math.floor((V - I) / J);
                    D = W[Y[F * Z + E] ? 1 : 0]
                }
                Q[H++] = D.r, Q[H++] = D.g, Q[H++] = D.b, Q[H] = D.a
            }
    }
});

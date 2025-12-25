var G_ = U((bv5, IS2) => {
    var lJ1 = /^win/.test(process.platform),
        xv5 = /\//g,
        yv5 = /^(\w{2,}):\/\//i,
        qD0 = bv5,
        vv5 = /~1/g,
        kv5 = /~0/g,
        UD0 = [/\?/g, "%3F", /\#/g, "%23"],
        wD0 = [/\%23/g, "#", /\%24/g, "$", /\%26/g, "&", /\%2C/g, ",", /\%40/g, "@"];
    bv5.parse = LA("url").parse;
    bv5.resolve = LA("url").resolve;
    bv5.cwd = function() {
        let Q = process.cwd(),
            B = Q.slice(-1);
        if (B === "/" || B === "\\") return Q;
        else return Q + "/"
    };
    bv5.getProtocol = function(Q) {
        let B = yv5.exec(Q);
        if (B) return B[1].toLowerCase()
    };
    bv5.getExtension = function(Q) {
        let B = Q.lastIndexOf(".");
        if (B >= 0) return qD0.stripQuery(Q.substr(B).toLowerCase());
        return ""
    };
    bv5.stripQuery = function(Q) {
        let B = Q.indexOf("?");
        if (B >= 0) Q = Q.substr(0, B);
        return Q
    };
    bv5.getHash = function(Q) {
        let B = Q.indexOf("#");
        if (B >= 0) return Q.substr(B);
        return "#"
    };
    bv5.stripHash = function(Q) {
        let B = Q.indexOf("#");
        if (B >= 0) Q = Q.substr(0, B);
        return Q
    };
    bv5.isHttp = function(Q) {
        let B = qD0.getProtocol(Q);
        if (B === "http" || B === "https") return !0;
        else if (B === void 0) return !1;
        else return !1
    };
    bv5.isFileSystemPath = function(Q) {
        let B = qD0.getProtocol(Q);
        return B === void 0 || B === "file"
    };
    bv5.fromFileSystemPath = function(Q) {
        if (lJ1) Q = Q.replace(/\\/g, "/");
        Q = encodeURI(Q);
        for (let B = 0; B < UD0.length; B += 2) Q = Q.replace(UD0[B], UD0[B + 1]);
        return Q
    };
    bv5.toFileSystemPath = function(Q, B) {
        Q = decodeURI(Q);
        for (let Z = 0; Z < wD0.length; Z += 2) Q = Q.replace(wD0[Z], wD0[Z + 1]);
        let G = Q.substr(0, 7).toLowerCase() === "file://";
        if (G) {
            if (Q = Q[7] === "/" ? Q.substr(8) : Q.substr(7), lJ1 && Q[1] === "/") Q = Q[0] + ":" + Q.substr(1);
            if (B) Q = "file:///" + Q;
            else G = !1, Q = lJ1 ? Q : "/" + Q
        }
        if (lJ1 && !G) {
            if (Q = Q.replace(xv5, "\\"), Q.substr(1, 2) === ":\\") Q = Q[0].toUpperCase() + Q.substr(1)
        }
        return Q
    };
    bv5.safePointerToPath = function(Q) {
        if (Q.length <= 1 || Q[0] !== "#" || Q[1] !== "/") return [];
        return Q.slice(2).split("/").map((B) => {
            return decodeURIComponent(B).replace(vv5, "/").replace(kv5, "~")
        })
    }
});

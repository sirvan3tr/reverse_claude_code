var Fr1 = U((GK3, vC) => {
    var SW3 = DMB(),
        HF = Jr1(),
        {
            utf8DecodeWithoutBOM: xW3
        } = l01(),
        {
            percentDecodeString: yW3,
            utf8PercentEncodeCodePoint: a01,
            utf8PercentEncodeString: o01,
            isC0ControlPercentEncode: jMB,
            isFragmentPercentEncode: vW3,
            isQueryPercentEncode: kW3,
            isSpecialQueryPercentEncode: bW3,
            isPathPercentEncode: fW3,
            isUserinfoPercentEncode: Vr1
        } = i01();

    function WB(A) {
        return A.codePointAt(0)
    }
    var TMB = {
            ftp: 21,
            file: null,
            http: 80,
            https: 443,
            ws: 80,
            wss: 443
        },
        Q8 = Symbol("failure");

    function OMB(A) {
        return [...A].length
    }

    function MMB(A, Q) {
        let B = A[Q];
        return isNaN(B) ? void 0 : String.fromCodePoint(B)
    }

    function RMB(A) {
        return A === "." || A.toLowerCase() === "%2e"
    }

    function hW3(A) {
        return A = A.toLowerCase(), A === ".." || A === "%2e." || A === ".%2e" || A === "%2e%2e"
    }

    function gW3(A, Q) {
        return HF.isASCIIAlpha(A) && (Q === WB(":") || Q === WB("|"))
    }

    function PMB(A) {
        return A.length === 2 && HF.isASCIIAlpha(A.codePointAt(0)) && (A[1] === ":" || A[1] === "|")
    }

    function uW3(A) {
        return A.length === 2 && HF.isASCIIAlpha(A.codePointAt(0)) && A[1] === ":"
    }

    function SMB(A) {
        return A.search(/\u0000|\u0009|\u000A|\u000D|\u0020|#|\/|:|<|>|\?|@|\[|\\|\]|\^|\|/u) !== -1
    }

    function mW3(A) {
        return SMB(A) || A.search(/[\u0000-\u001F]|%|\u007F/u) !== -1
    }

    function n01(A) {
        return TMB[A] !== void 0
    }

    function VF(A) {
        return n01(A.scheme)
    }

    function Wr1(A) {
        return !n01(A.scheme)
    }

    function xMB(A) {
        return TMB[A]
    }

    function yMB(A) {
        if (A === "") return Q8;
        let Q = 10;
        if (A.length >= 2 && A.charAt(0) === "0" && A.charAt(1).toLowerCase() === "x") A = A.substring(2), Q = 16;
        else if (A.length >= 2 && A.charAt(0) === "0") A = A.substring(1), Q = 8;
        if (A === "") return 0;
        let B = /[^0-7]/u;
        if (Q === 10) B = /[^0-9]/u;
        if (Q === 16) B = /[^0-9A-Fa-f]/u;
        if (B.test(A)) return Q8;
        return parseInt(A, Q)
    }

    function dW3(A) {
        let Q = A.split(".");
        if (Q[Q.length - 1] === "") {
            if (Q.length > 1) Q.pop()
        }
        if (Q.length > 4) return Q8;
        let B = [];
        for (let Y of Q) {
            let J = yMB(Y);
            if (J === Q8) return Q8;
            B.push(J)
        }
        for (let Y = 0; Y < B.length - 1; ++Y)
            if (B[Y] > 255) return Q8;
        if (B[B.length - 1] >= 256 ** (5 - B.length)) return Q8;
        let G = B.pop(),
            Z = 0;
        for (let Y of B) G += Y * 256 ** (3 - Z), ++Z;
        return G
    }

    function pW3(A) {
        let Q = "",
            B = A;
        for (let G = 1; G <= 4; ++G) {
            if (Q = String(B % 256) + Q, G !== 4) Q = `.${Q}`;
            B = Math.floor(B / 256)
        }
        return Q
    }

    function cW3(A) {
        let Q = [0, 0, 0, 0, 0, 0, 0, 0],
            B = 0,
            G = null,
            Z = 0;
        if (A = Array.from(A, (Y) => Y.codePointAt(0)), A[Z] === WB(":")) {
            if (A[Z + 1] !== WB(":")) return Q8;
            Z += 2, ++B, G = B
        }
        while (Z < A.length) {
            if (B === 8) return Q8;
            if (A[Z] === WB(":")) {
                if (G !== null) return Q8;
                ++Z, ++B, G = B;
                continue
            }
            let Y = 0,
                J = 0;
            while (J < 4 && HF.isASCIIHex(A[Z])) Y = Y * 16 + parseInt(MMB(A, Z), 16), ++Z, ++J;
            if (A[Z] === WB(".")) {
                if (J === 0) return Q8;
                if (Z -= J, B > 6) return Q8;
                let X = 0;
                while (A[Z] !== void 0) {
                    let I = null;
                    if (X > 0)
                        if (A[Z] === WB(".") && X < 4) ++Z;
                        else return Q8;
                    if (!HF.isASCIIDigit(A[Z])) return Q8;
                    while (HF.isASCIIDigit(A[Z])) {
                        let W = parseInt(MMB(A, Z));
                        if (I === null) I = W;
                        else if (I === 0) return Q8;
                        else I = I * 10 + W;
                        if (I > 255) return Q8;
                        ++Z
                    }
                    if (Q[B] = Q[B] * 256 + I, ++X, X === 2 || X === 4) ++B
                }
                if (X !== 4) return Q8;
                break
            } else if (A[Z] === WB(":")) {
                if (++Z, A[Z] === void 0) return Q8
            } else if (A[Z] !== void 0) return Q8;
            Q[B] = Y, ++B
        }
        if (G !== null) {
            let Y = B - G;
            B = 7;
            while (B !== 0 && Y > 0) {
                let J = Q[G + Y - 1];
                Q[G + Y - 1] = Q[B], Q[B] = J, --B, --Y
            }
        } else if (G === null && B !== 8) return Q8;
        return Q
    }

    function lW3(A) {
        let Q = "",
            B = aW3(A),
            G = !1;
        for (let Z = 0; Z <= 7; ++Z) {
            if (G && A[Z] === 0) continue;
            else if (G) G = !1;
            if (B === Z) {
                Q += Z === 0 ? "::" : ":", G = !0;
                continue
            }
            if (Q += A[Z].toString(16), Z !== 7) Q += ":"
        }
        return Q
    }

    function Kr1(A, Q = !1) {
        if (A[0] === "[") {
            if (A[A.length - 1] !== "]") return Q8;
            return cW3(A.substring(1, A.length - 1))
        }
        if (Q) return nW3(A);
        let B = xW3(yW3(A)),
            G = oW3(B);
        if (G === Q8) return Q8;
        if (iW3(G)) return dW3(G);
        return G
    }

    function iW3(A) {
        let Q = A.split(".");
        if (Q[Q.length - 1] === "") {
            if (Q.length === 1) return !1;
            Q.pop()
        }
        let B = Q[Q.length - 1];
        if (yMB(B) !== Q8) return !0;
        if (/^[0-9]+$/u.test(B)) return !0;
        return !1
    }

    function nW3(A) {
        if (SMB(A)) return Q8;
        return o01(A, jMB)
    }

    function aW3(A) {
        let Q = null,
            B = 1,
            G = null,
            Z = 0;
        for (let Y = 0; Y < A.length; ++Y)
            if (A[Y] !== 0) {
                if (Z > B) Q = G, B = Z;
                G = null, Z = 0
            } else {
                if (G === null) G = Y;
                ++Z
            } if (Z > B) return G;
        return Q
    }

    function Hr1(A) {
        if (typeof A === "number") return pW3(A);
        if (A instanceof Array) return `[${lW3(A)}]`;
        return A
    }

    function oW3(A, Q = !1) {
        let B = SW3.toASCII(A, {
            checkHyphens: Q,
            checkBidi: !0,
            checkJoiners: !0,
            useSTD3ASCIIRules: Q,
            transitionalProcessing: !1,
            verifyDNSLength: Q,
            ignoreInvalidPunycode: !1
        });
        if (B === null) return Q8;
        if (!Q) {
            if (B === "") return Q8;
            if (mW3(B)) return Q8
        }
        return B
    }

    function rW3(A) {
        let Q = 0,
            B = A.length;
        for (; Q < B; ++Q)
            if (A.charCodeAt(Q) > 32) break;
        for (; B > Q; --B)
            if (A.charCodeAt(B - 1) > 32) break;
        return A.substring(Q, B)
    }

    function sW3(A) {
        return A.replace(/\u0009|\u000A|\u000D/ug, "")
    }

    function vMB(A) {
        let {
            path: Q
        } = A;
        if (Q.length === 0) return;
        if (A.scheme === "file" && Q.length === 1 && eW3(Q[0])) return;
        Q.pop()
    }

    function kMB(A) {
        return A.username !== "" || A.password !== ""
    }

    function tW3(A) {
        return A.host === null || A.host === "" || A.scheme === "file"
    }

    function yOA(A) {
        return typeof A.path === "string"
    }

    function eW3(A) {
        return /^[A-Za-z]:$/u.test(A)
    }

    function EI(A, Q, B, G, Z) {
        if (this.pointer = 0, this.input = A, this.base = Q || null, this.encodingOverride = B || "utf-8", this.stateOverride = Z, this.url = G, this.failure = !1, this.parseError = !1, !this.url) {
            this.url = {
                scheme: "",
                username: "",
                password: "",
                host: null,
                port: null,
                path: [],
                query: null,
                fragment: null
            };
            let J = rW3(this.input);
            if (J !== this.input) this.parseError = !0;
            this.input = J
        }
        let Y = sW3(this.input);
        if (Y !== this.input) this.parseError = !0;
        this.input = Y, this.state = Z || "scheme start", this.buffer = "", this.atFlag = !1, this.arrFlag = !1, this.passwordTokenSeenFlag = !1, this.input = Array.from(this.input, (J) => J.codePointAt(0));
        for (; this.pointer <= this.input.length; ++this.pointer) {
            let J = this.input[this.pointer],
                X = isNaN(J) ? void 0 : String.fromCodePoint(J),
                I = this[`parse ${this.state}`](J, X);
            if (!I) break;
            else if (I === Q8) {
                this.failure = !0;
                break
            }
        }
    }
    EI.prototype["parse scheme start"] = function(Q, B) {
        if (HF.isASCIIAlpha(Q)) this.buffer += B.toLowerCase(), this.state = "scheme";
        else if (!this.stateOverride) this.state = "no scheme", --this.pointer;
        else return this.parseError = !0, Q8;
        return !0
    };
    EI.prototype["parse scheme"] = function(Q, B) {
        if (HF.isASCIIAlphanumeric(Q) || Q === WB("+") || Q === WB("-") || Q === WB(".")) this.buffer += B.toLowerCase();
        else if (Q === WB(":")) {
            if (this.stateOverride) {
                if (VF(this.url) && !n01(this.buffer)) return !1;
                if (!VF(this.url) && n01(this.buffer)) return !1;
                if ((kMB(this.url) || this.url.port !== null) && this.buffer === "file") return !1;
                if (this.url.scheme === "file" && this.url.host === "") return !1
            }
            if (this.url.scheme = this.buffer, this.stateOverride) {
                if (this.url.port === xMB(this.url.scheme)) this.url.port = null;
                return !1
            }
            if (this.buffer = "", this.url.scheme === "file") {
                if (this.input[this.pointer + 1] !== WB("/") || this.input[this.pointer + 2] !== WB("/")) this.parseError = !0;
                this.state = "file"
            } else if (VF(this.url) && this.base !== null && this.base.scheme === this.url.scheme) this.state = "special relative or authority";
            else if (VF(this.url)) this.state = "special authority slashes";
            else if (this.input[this.pointer + 1] === WB("/")) this.state = "path or authority", ++this.pointer;
            else this.url.path = "", this.state = "opaque path"
        } else if (!this.stateOverride) this.buffer = "", this.state = "no scheme", this.pointer = -1;
        else return this.parseError = !0, Q8;
        return !0
    };
    EI.prototype["parse no scheme"] = function(Q) {
        if (this.base === null || yOA(this.base) && Q !== WB("#")) return Q8;
        else if (yOA(this.base) && Q === WB("#")) this.url.scheme = this.base.scheme, this.url.path = this.base.path, this.url.query = this.base.query, this.url.fragment = "", this.state = "fragment";
        else if (this.base.scheme === "file") this.state = "file", --this.pointer;
        else this.state = "relative", --this.pointer;
        return !0
    };
    EI.prototype["parse special relative or authority"] = function(Q) {
        if (Q === WB("/") && this.input[this.pointer + 1] === WB("/")) this.state = "special authority ignore slashes", ++this.pointer;
        else this.parseError = !0, this.state = "relative", --this.pointer;
        return !0
    };
    EI.prototype["parse path or authority"] = function(Q) {
        if (Q === WB("/")) this.state = "authority";
        else this.state = "path", --this.pointer;
        return !0
    };
    EI.prototype["parse relative"] = function(Q) {
        if (this.url.scheme = this.base.scheme, Q === WB("/")) this.state = "relative slash";
        else if (VF(this.url) && Q === WB("\\")) this.parseError = !0, this.state = "relative slash";
        else if (this.url.username = this.base.username, this.url.password = this.base.password, this.url.host = this.base.host, this.url.port = this.base.port, this.url.path = this.base.path.slice(), this.url.query = this.base.query, Q === WB("?")) this.url.query = "", this.state = "query";
        else if (Q === WB("#")) this.url.fragment = "", this.state = "fragment";
        else if (!isNaN(Q)) this.url.query = null, this.url.path.pop(), this.state = "path", --this.pointer;
        return !0
    };
    EI.prototype["parse relative slash"] = function(Q) {
        if (VF(this.url) && (Q === WB("/") || Q === WB("\\"))) {
            if (Q === WB("\\")) this.parseError = !0;
            this.state = "special authority ignore slashes"
        } else if (Q === WB("/")) this.state = "authority";
        else this.url.username = this.base.username, this.url.password = this.base.password, this.url.host = this.base.host, this.url.port = this.base.port, this.state = "path", --this.pointer;
        return !0
    };
    EI.prototype["parse special authority slashes"] = function(Q) {
        if (Q === WB("/") && this.input[this.pointer + 1] === WB("/")) this.state = "special authority ignore slashes", ++this.pointer;
        else this.parseError = !0, this.state = "special authority ignore slashes", --this.pointer;
        return !0
    };
    EI.prototype["parse special authority ignore slashes"] = function(Q) {
        if (Q !== WB("/") && Q !== WB("\\")) this.state = "authority", --this.pointer;
        else this.parseError = !0;
        return !0
    };
    EI.prototype["parse authority"] = function(Q, B) {
        if (Q === WB("@")) {
            if (this.parseError = !0, this.atFlag) this.buffer = `%40${this.buffer}`;
            this.atFlag = !0;
            let G = OMB(this.buffer);
            for (let Z = 0; Z < G; ++Z) {
                let Y = this.buffer.codePointAt(Z);
                if (Y === WB(":") && !this.passwordTokenSeenFlag) {
                    this.passwordTokenSeenFlag = !0;
                    continue
                }
                let J = a01(Y, Vr1);
                if (this.passwordTokenSeenFlag) this.url.password += J;
                else this.url.username += J
            }
            this.buffer = ""
        } else if (isNaN(Q) || Q === WB("/") || Q === WB("?") || Q === WB("#") || VF(this.url) && Q === WB("\\")) {
            if (this.atFlag && this.buffer === "") return this.parseError = !0, Q8;
            this.pointer -= OMB(this.buffer) + 1, this.buffer = "", this.state = "host"
        } else this.buffer += B;
        return !0
    };
    EI.prototype["parse hostname"] = EI.prototype["parse host"] = function(Q, B) {
        if (this.stateOverride && this.url.scheme === "file") --this.pointer, this.state = "file host";
        else if (Q === WB(":") && !this.arrFlag) {
            if (this.buffer === "") return this.parseError = !0, Q8;
            if (this.stateOverride === "hostname") return !1;
            let G = Kr1(this.buffer, Wr1(this.url));
            if (G === Q8) return Q8;
            this.url.host = G, this.buffer = "", this.state = "port"
        } else if (isNaN(Q) || Q === WB("/") || Q === WB("?") || Q === WB("#") || VF(this.url) && Q === WB("\\")) {
            if (--this.pointer, VF(this.url) && this.buffer === "") return this.parseError = !0, Q8;
            else if (this.stateOverride && this.buffer === "" && (kMB(this.url) || this.url.port !== null)) return this.parseError = !0, !1;
            let G = Kr1(this.buffer, Wr1(this.url));
            if (G === Q8) return Q8;
            if (this.url.host = G, this.buffer = "", this.state = "path start", this.stateOverride) return !1
        } else {
            if (Q === WB("[")) this.arrFlag = !0;
            else if (Q === WB("]")) this.arrFlag = !1;
            this.buffer += B
        }
        return !0
    };
    EI.prototype["parse port"] = function(Q, B) {
        if (HF.isASCIIDigit(Q)) this.buffer += B;
        else if (isNaN(Q) || Q === WB("/") || Q === WB("?") || Q === WB("#") || VF(this.url) && Q === WB("\\") || this.stateOverride) {
            if (this.buffer !== "") {
                let G = parseInt(this.buffer);
                if (G > 65535) return this.parseError = !0, Q8;
                this.url.port = G === xMB(this.url.scheme) ? null : G, this.buffer = ""
            }
            if (this.stateOverride) return !1;
            this.state = "path start", --this.pointer
        } else return this.parseError = !0, Q8;
        return !0
    };
    var AK3 = new Set([WB("/"), WB("\\"), WB("?"), WB("#")]);

    function bMB(A, Q) {
        let B = A.length - Q;
        return B >= 2 && gW3(A[Q], A[Q + 1]) && (B === 2 || AK3.has(A[Q + 2]))
    }
    EI.prototype["parse file"] = function(Q) {
        if (this.url.scheme = "file", this.url.host = "", Q === WB("/") || Q === WB("\\")) {
            if (Q === WB("\\")) this.parseError = !0;
            this.state = "file slash"
        } else if (this.base !== null && this.base.scheme === "file") {
            if (this.url.host = this.base.host, this.url.path = this.base.path.slice(), this.url.query = this.base.query, Q === WB("?")) this.url.query = "", this.state = "query";
            else if (Q === WB("#")) this.url.fragment = "", this.state = "fragment";
            else if (!isNaN(Q)) {
                if (this.url.query = null, !bMB(this.input, this.pointer)) vMB(this.url);
                else this.parseError = !0, this.url.path = [];
                this.state = "path", --this.pointer
            }
        } else this.state = "path", --this.pointer;
        return !0
    };
    EI.prototype["parse file slash"] = function(Q) {
        if (Q === WB("/") || Q === WB("\\")) {
            if (Q === WB("\\")) this.parseError = !0;
            this.state = "file host"
        } else {
            if (this.base !== null && this.base.scheme === "file") {
                if (!bMB(this.input, this.pointer) && uW3(this.base.path[0])) this.url.path.push(this.base.path[0]);
                this.url.host = this.base.host
            }
            this.state = "path", --this.pointer
        }
        return !0
    };
    EI.prototype["parse file host"] = function(Q, B) {
        if (isNaN(Q) || Q === WB("/") || Q === WB("\\") || Q === WB("?") || Q === WB("#"))
            if (--this.pointer, !this.stateOverride && PMB(this.buffer)) this.parseError = !0, this.state = "path";
            else if (this.buffer === "") {
            if (this.url.host = "", this.stateOverride) return !1;
            this.state = "path start"
        } else {
            let G = Kr1(this.buffer, Wr1(this.url));
            if (G === Q8) return Q8;
            if (G === "localhost") G = "";
            if (this.url.host = G, this.stateOverride) return !1;
            this.buffer = "", this.state = "path start"
        } else this.buffer += B;
        return !0
    };
    EI.prototype["parse path start"] = function(Q) {
        if (VF(this.url)) {
            if (Q === WB("\\")) this.parseError = !0;
            if (this.state = "path", Q !== WB("/") && Q !== WB("\\")) --this.pointer
        } else if (!this.stateOverride && Q === WB("?")) this.url.query = "", this.state = "query";
        else if (!this.stateOverride && Q === WB("#")) this.url.fragment = "", this.state = "fragment";
        else if (Q !== void 0) {
            if (this.state = "path", Q !== WB("/")) --this.pointer
        } else if (this.stateOverride && this.url.host === null) this.url.path.push("");
        return !0
    };
    EI.prototype["parse path"] = function(Q) {
        if (isNaN(Q) || Q === WB("/") || VF(this.url) && Q === WB("\\") || !this.stateOverride && (Q === WB("?") || Q === WB("#"))) {
            if (VF(this.url) && Q === WB("\\")) this.parseError = !0;
            if (hW3(this.buffer)) {
                if (vMB(this.url), Q !== WB("/") && !(VF(this.url) && Q === WB("\\"))) this.url.path.push("")
            } else if (RMB(this.buffer) && Q !== WB("/") && !(VF(this.url) && Q === WB("\\"))) this.url.path.push("");
            else if (!RMB(this.buffer)) {
                if (this.url.scheme === "file" && this.url.path.length === 0 && PMB(this.buffer)) this.buffer = `${this.buffer[0]}:`;
                this.url.path.push(this.buffer)
            }
            if (this.buffer = "", Q === WB("?")) this.url.query = "", this.state = "query";
            if (Q === WB("#")) this.url.fragment = "", this.state = "fragment"
        } else {
            if (Q === WB("%") && (!HF.isASCIIHex(this.input[this.pointer + 1]) || !HF.isASCIIHex(this.input[this.pointer + 2]))) this.parseError = !0;
            this.buffer += a01(Q, fW3)
        }
        return !0
    };
    EI.prototype["parse opaque path"] = function(Q) {
        if (Q === WB("?")) this.url.query = "", this.state = "query";
        else if (Q === WB("#")) this.url.fragment = "", this.state = "fragment";
        else if (Q === WB(" ")) {
            let B = this.input[this.pointer + 1];
            if (B === WB("?") || B === WB("#")) this.url.path += "%20";
            else this.url.path += " "
        } else {
            if (!isNaN(Q) && Q !== WB("%")) this.parseError = !0;
            if (Q === WB("%") && (!HF.isASCIIHex(this.input[this.pointer + 1]) || !HF.isASCIIHex(this.input[this.pointer + 2]))) this.parseError = !0;
            if (!isNaN(Q)) this.url.path += a01(Q, jMB)
        }
        return !0
    };
    EI.prototype["parse query"] = function(Q, B) {
        if (!VF(this.url) || this.url.scheme === "ws" || this.url.scheme === "wss") this.encodingOverride = "utf-8";
        if (!this.stateOverride && Q === WB("#") || isNaN(Q)) {
            let G = VF(this.url) ? bW3 : kW3;
            if (this.url.query += o01(this.buffer, G), this.buffer = "", Q === WB("#")) this.url.fragment = "", this.state = "fragment"
        } else if (!isNaN(Q)) {
            if (Q === WB("%") && (!HF.isASCIIHex(this.input[this.pointer + 1]) || !HF.isASCIIHex(this.input[this.pointer + 2]))) this.parseError = !0;
            this.buffer += B
        }
        return !0
    };
    EI.prototype["parse fragment"] = function(Q) {
        if (!isNaN(Q)) {
            if (Q === WB("%") && (!HF.isASCIIHex(this.input[this.pointer + 1]) || !HF.isASCIIHex(this.input[this.pointer + 2]))) this.parseError = !0;
            this.url.fragment += a01(Q, vW3)
        }
        return !0
    };

    function QK3(A, Q) {
        let B = `${A.scheme}:`;
        if (A.host !== null) {
            if (B += "//", A.username !== "" || A.password !== "") {
                if (B += A.username, A.password !== "") B += `:${A.password}`;
                B += "@"
            }
            if (B += Hr1(A.host), A.port !== null) B += `:${A.port}`
        }
        if (A.host === null && !yOA(A) && A.path.length > 1 && A.path[0] === "") B += "/.";
        if (B += Dr1(A), A.query !== null) B += `?${A.query}`;
        if (!Q && A.fragment !== null) B += `#${A.fragment}`;
        return B
    }

    function BK3(A) {
        let Q = `${A.scheme}://`;
        if (Q += Hr1(A.host), A.port !== null) Q += `:${A.port}`;
        return Q
    }

    function Dr1(A) {
        if (yOA(A)) return A.path;
        let Q = "";
        for (let B of A.path) Q += `/${B}`;
        return Q
    }
    GK3.serializeURL = QK3;
    GK3.serializePath = Dr1;
    GK3.serializeURLOrigin = function(A) {
        switch (A.scheme) {
            case "blob": {
                let Q = GK3.parseURL(Dr1(A));
                if (Q === null) return "null";
                if (Q.scheme !== "http" && Q.scheme !== "https") return "null";
                return GK3.serializeURLOrigin(Q)
            }
            case "ftp":
            case "http":
            case "https":
            case "ws":
            case "wss":
                return BK3({
                    scheme: A.scheme,
                    host: A.host,
                    port: A.port
                });
            case "file":
                return "null";
            default:
                return "null"
        }
    };
    GK3.basicURLParse = function(A, Q) {
        if (Q === void 0) Q = {};
        let B = new EI(A, Q.baseURL, Q.encodingOverride, Q.url, Q.stateOverride);
        if (B.failure) return null;
        return B.url
    };
    GK3.setTheUsername = function(A, Q) {
        A.username = o01(Q, Vr1)
    };
    GK3.setThePassword = function(A, Q) {
        A.password = o01(Q, Vr1)
    };
    GK3.serializeHost = Hr1;
    GK3.cannotHaveAUsernamePasswordPort = tW3;
    GK3.hasAnOpaquePath = yOA;
    GK3.serializeInteger = function(A) {
        return String(A)
    };
    GK3.parseURL = function(A, Q) {
        if (Q === void 0) Q = {};
        return GK3.basicURLParse(A, {
            baseURL: Q.baseURL,
            encodingOverride: Q.encodingOverride
        })
    }
});

var ARB = U((SK3) => {
    var DZ = Fr1(),
        eMB = Er1(),
        PK3 = $r1();
    SK3.implementation = class A {
        constructor(Q, [B, G]) {
            let Z = null;
            if (G !== void 0) {
                if (Z = DZ.basicURLParse(G), Z === null) throw TypeError(`Invalid base URL: ${G}`)
            }
            let Y = DZ.basicURLParse(B, {
                baseURL: Z
            });
            if (Y === null) throw TypeError(`Invalid URL: ${B}`);
            let J = Y.query !== null ? Y.query : "";
            this._url = Y, this._query = PK3.createImpl(Q, [J], {
                doNotStripQMark: !0
            }), this._query._url = this
        }
        static parse(Q, B, G) {
            try {
                return new A(Q, [B, G])
            } catch {
                return null
            }
        }
        static canParse(Q, B) {
            let G = null;
            if (B !== void 0) {
                if (G = DZ.basicURLParse(B), G === null) return !1
            }
            if (DZ.basicURLParse(Q, {
                    baseURL: G
                }) === null) return !1;
            return !0
        }
        get href() {
            return DZ.serializeURL(this._url)
        }
        set href(Q) {
            let B = DZ.basicURLParse(Q);
            if (B === null) throw TypeError(`Invalid URL: ${Q}`);
            this._url = B, this._query._list.splice(0);
            let {
                query: G
            } = B;
            if (G !== null) this._query._list = eMB.parseUrlencodedString(G)
        }
        get origin() {
            return DZ.serializeURLOrigin(this._url)
        }
        get protocol() {
            return `${this._url.scheme}:`
        }
        set protocol(Q) {
            DZ.basicURLParse(`${Q}:`, {
                url: this._url,
                stateOverride: "scheme start"
            })
        }
        get username() {
            return this._url.username
        }
        set username(Q) {
            if (DZ.cannotHaveAUsernamePasswordPort(this._url)) return;
            DZ.setTheUsername(this._url, Q)
        }
        get password() {
            return this._url.password
        }
        set password(Q) {
            if (DZ.cannotHaveAUsernamePasswordPort(this._url)) return;
            DZ.setThePassword(this._url, Q)
        }
        get host() {
            let Q = this._url;
            if (Q.host === null) return "";
            if (Q.port === null) return DZ.serializeHost(Q.host);
            return `${DZ.serializeHost(Q.host)}:${DZ.serializeInteger(Q.port)}`
        }
        set host(Q) {
            if (DZ.hasAnOpaquePath(this._url)) return;
            DZ.basicURLParse(Q, {
                url: this._url,
                stateOverride: "host"
            })
        }
        get hostname() {
            if (this._url.host === null) return "";
            return DZ.serializeHost(this._url.host)
        }
        set hostname(Q) {
            if (DZ.hasAnOpaquePath(this._url)) return;
            DZ.basicURLParse(Q, {
                url: this._url,
                stateOverride: "hostname"
            })
        }
        get port() {
            if (this._url.port === null) return "";
            return DZ.serializeInteger(this._url.port)
        }
        set port(Q) {
            if (DZ.cannotHaveAUsernamePasswordPort(this._url)) return;
            if (Q === "") this._url.port = null;
            else DZ.basicURLParse(Q, {
                url: this._url,
                stateOverride: "port"
            })
        }
        get pathname() {
            return DZ.serializePath(this._url)
        }
        set pathname(Q) {
            if (DZ.hasAnOpaquePath(this._url)) return;
            this._url.path = [], DZ.basicURLParse(Q, {
                url: this._url,
                stateOverride: "path start"
            })
        }
        get search() {
            if (this._url.query === null || this._url.query === "") return "";
            return `?${this._url.query}`
        }
        set search(Q) {
            let B = this._url;
            if (Q === "") {
                B.query = null, this._query._list = [];
                return
            }
            let G = Q[0] === "?" ? Q.substring(1) : Q;
            B.query = "", DZ.basicURLParse(G, {
                url: B,
                stateOverride: "query"
            }), this._query._list = eMB.parseUrlencodedString(G)
        }
        get searchParams() {
            return this._query
        }
        get hash() {
            if (this._url.fragment === null || this._url.fragment === "") return "";
            return `#${this._url.fragment}`
        }
        set hash(Q) {
            if (Q === "") {
                this._url.fragment = null;
                return
            }
            let B = Q[0] === "#" ? Q.substring(1) : Q;
            this._url.fragment = "", DZ.basicURLParse(B, {
                url: this._url,
                stateOverride: "fragment"
            })
        }
        toJSON() {
            return this.href
        }
    }
});

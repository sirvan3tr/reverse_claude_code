var f0Q = U((Sf7, b0Q) => {
    var Fw1 = uAQ(),
        n04 = LA("util"),
        Vw1 = LA("path"),
        a04 = LA("http"),
        o04 = LA("https"),
        r04 = LA("url").parse,
        s04 = LA("fs"),
        t04 = LA("stream").Stream,
        Hw1 = aAQ(),
        e04 = V1Q(),
        AQ4 = y0Q(),
        Dw1 = k0Q();
    b0Q.exports = i5;
    n04.inherits(i5, Fw1);

    function i5(A) {
        if (!(this instanceof i5)) return new i5(A);
        this._overheadLength = 0, this._valueLength = 0, this._valuesToMeasure = [], Fw1.call(this), A = A || {};
        for (var Q in A) this[Q] = A[Q]
    }
    i5.LINE_BREAK = `\r
`;
    i5.DEFAULT_CONTENT_TYPE = "application/octet-stream";
    i5.prototype.append = function(A, Q, B) {
        if (B = B || {}, typeof B == "string") B = {
            filename: B
        };
        var G = Fw1.prototype.append.bind(this);
        if (typeof Q == "number") Q = "" + Q;
        if (Array.isArray(Q)) {
            this._error(Error("Arrays are not supported."));
            return
        }
        var Z = this._multiPartHeader(A, Q, B),
            Y = this._multiPartFooter();
        G(Z), G(Q), G(Y), this._trackLength(Z, Q, B)
    };
    i5.prototype._trackLength = function(A, Q, B) {
        var G = 0;
        if (B.knownLength != null) G += +B.knownLength;
        else if (Buffer.isBuffer(Q)) G = Q.length;
        else if (typeof Q === "string") G = Buffer.byteLength(Q);
        if (this._valueLength += G, this._overheadLength += Buffer.byteLength(A) + i5.LINE_BREAK.length, !Q || !Q.path && !(Q.readable && Object.prototype.hasOwnProperty.call(Q, "httpVersion")) && !(Q instanceof t04)) return;
        if (!B.knownLength) this._valuesToMeasure.push(Q)
    };
    i5.prototype._lengthRetriever = function(A, Q) {
        if (Object.prototype.hasOwnProperty.call(A, "fd"))
            if (A.end != null && A.end != 1 / 0 && A.start != null) Q(null, A.end + 1 - (A.start ? A.start : 0));
            else s04.stat(A.path, function(B, G) {
                var Z;
                if (B) {
                    Q(B);
                    return
                }
                Z = G.size - (A.start ? A.start : 0), Q(null, Z)
            });
        else if (Object.prototype.hasOwnProperty.call(A, "httpVersion")) Q(null, +A.headers["content-length"]);
        else if (Object.prototype.hasOwnProperty.call(A, "httpModule")) A.on("response", function(B) {
            A.pause(), Q(null, +B.headers["content-length"])
        }), A.resume();
        else Q("Unknown stream")
    };
    i5.prototype._multiPartHeader = function(A, Q, B) {
        if (typeof B.header == "string") return B.header;
        var G = this._getContentDisposition(Q, B),
            Z = this._getContentType(Q, B),
            Y = "",
            J = {
                "Content-Disposition": ["form-data", 'name="' + A + '"'].concat(G || []),
                "Content-Type": [].concat(Z || [])
            };
        if (typeof B.header == "object") Dw1(J, B.header);
        var X;
        for (var I in J)
            if (Object.prototype.hasOwnProperty.call(J, I)) {
                if (X = J[I], X == null) continue;
                if (!Array.isArray(X)) X = [X];
                if (X.length) Y += I + ": " + X.join("; ") + i5.LINE_BREAK
            } return "--" + this.getBoundary() + i5.LINE_BREAK + Y + i5.LINE_BREAK
    };
    i5.prototype._getContentDisposition = function(A, Q) {
        var B, G;
        if (typeof Q.filepath === "string") B = Vw1.normalize(Q.filepath).replace(/\\/g, "/");
        else if (Q.filename || A.name || A.path) B = Vw1.basename(Q.filename || A.name || A.path);
        else if (A.readable && Object.prototype.hasOwnProperty.call(A, "httpVersion")) B = Vw1.basename(A.client._httpMessage.path || "");
        if (B) G = 'filename="' + B + '"';
        return G
    };
    i5.prototype._getContentType = function(A, Q) {
        var B = Q.contentType;
        if (!B && A.name) B = Hw1.lookup(A.name);
        if (!B && A.path) B = Hw1.lookup(A.path);
        if (!B && A.readable && Object.prototype.hasOwnProperty.call(A, "httpVersion")) B = A.headers["content-type"];
        if (!B && (Q.filepath || Q.filename)) B = Hw1.lookup(Q.filepath || Q.filename);
        if (!B && typeof A == "object") B = i5.DEFAULT_CONTENT_TYPE;
        return B
    };
    i5.prototype._multiPartFooter = function() {
        return function(A) {
            var Q = i5.LINE_BREAK,
                B = this._streams.length === 0;
            if (B) Q += this._lastBoundary();
            A(Q)
        }.bind(this)
    };
    i5.prototype._lastBoundary = function() {
        return "--" + this.getBoundary() + "--" + i5.LINE_BREAK
    };
    i5.prototype.getHeaders = function(A) {
        var Q, B = {
            "content-type": "multipart/form-data; boundary=" + this.getBoundary()
        };
        for (Q in A)
            if (Object.prototype.hasOwnProperty.call(A, Q)) B[Q.toLowerCase()] = A[Q];
        return B
    };
    i5.prototype.setBoundary = function(A) {
        this._boundary = A
    };
    i5.prototype.getBoundary = function() {
        if (!this._boundary) this._generateBoundary();
        return this._boundary
    };
    i5.prototype.getBuffer = function() {
        var A = new Buffer.alloc(0),
            Q = this.getBoundary();
        for (var B = 0, G = this._streams.length; B < G; B++)
            if (typeof this._streams[B] !== "function") {
                if (Buffer.isBuffer(this._streams[B])) A = Buffer.concat([A, this._streams[B]]);
                else A = Buffer.concat([A, Buffer.from(this._streams[B])]);
                if (typeof this._streams[B] !== "string" || this._streams[B].substring(2, Q.length + 2) !== Q) A = Buffer.concat([A, Buffer.from(i5.LINE_BREAK)])
            } return Buffer.concat([A, Buffer.from(this._lastBoundary())])
    };
    i5.prototype._generateBoundary = function() {
        var A = "--------------------------";
        for (var Q = 0; Q < 24; Q++) A += Math.floor(Math.random() * 10).toString(16);
        this._boundary = A
    };
    i5.prototype.getLengthSync = function() {
        var A = this._overheadLength + this._valueLength;
        if (this._streams.length) A += this._lastBoundary().length;
        if (!this.hasKnownLength()) this._error(Error("Cannot calculate proper length in synchronous way."));
        return A
    };
    i5.prototype.hasKnownLength = function() {
        var A = !0;
        if (this._valuesToMeasure.length) A = !1;
        return A
    };
    i5.prototype.getLength = function(A) {
        var Q = this._overheadLength + this._valueLength;
        if (this._streams.length) Q += this._lastBoundary().length;
        if (!this._valuesToMeasure.length) {
            process.nextTick(A.bind(this, null, Q));
            return
        }
        e04.parallel(this._valuesToMeasure, this._lengthRetriever, function(B, G) {
            if (B) {
                A(B);
                return
            }
            G.forEach(function(Z) {
                Q += Z
            }), A(null, Q)
        })
    };
    i5.prototype.submit = function(A, Q) {
        var B, G, Z = {
            method: "post"
        };
        if (typeof A == "string") A = r04(A), G = Dw1({
            port: A.port,
            path: A.pathname,
            host: A.hostname,
            protocol: A.protocol
        }, Z);
        else if (G = Dw1(A, Z), !G.port) G.port = G.protocol == "https:" ? 443 : 80;
        if (G.headers = this.getHeaders(A.headers), G.protocol == "https:") B = o04.request(G);
        else B = a04.request(G);
        return this.getLength(function(Y, J) {
            if (Y && Y !== "Unknown stream") {
                this._error(Y);
                return
            }
            if (J) B.setHeader("Content-Length", J);
            if (this.pipe(B), Q) {
                var X, I = function(W, K) {
                    return B.removeListener("error", I), B.removeListener("response", X), Q.call(this, W, K)
                };
                X = I.bind(this, null), B.on("error", I), B.on("response", X)
            }
        }.bind(this)), B
    };
    i5.prototype._error = function(A) {
        if (!this.error) this.error = A, this.pause(), this.emit("error", A)
    };
    i5.prototype.toString = function() {
        return "[object FormData]"
    };
    AQ4(i5, "FormData")
});

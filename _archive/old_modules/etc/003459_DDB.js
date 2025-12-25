var DDB = U((vKG, HDB) => {
    var Cv = Dv(),
        IQ3 = {
            and: "and",
            or: "or",
            eor: "eor"
        };

    function WQ3() {
        return this.options.removeAlpha = !0, this
    }

    function KQ3(A) {
        if (Cv.defined(A))
            if (Cv.number(A) && Cv.inRange(A, 0, 1)) this.options.ensureAlpha = A;
            else throw Cv.invalidParameterError("alpha", "number between 0 and 1", A);
        else this.options.ensureAlpha = 1;
        return this
    }

    function VQ3(A) {
        let Q = {
            red: 0,
            green: 1,
            blue: 2,
            alpha: 3
        };
        if (Object.keys(Q).includes(A)) A = Q[A];
        if (Cv.integer(A) && Cv.inRange(A, 0, 4)) this.options.extractChannel = A;
        else throw Cv.invalidParameterError("channel", "integer or one of: red, green, blue, alpha", A);
        return this
    }

    function HQ3(A, Q) {
        if (Array.isArray(A)) A.forEach(function(B) {
            this.options.joinChannelIn.push(this._createInputDescriptor(B, Q))
        }, this);
        else this.options.joinChannelIn.push(this._createInputDescriptor(A, Q));
        return this
    }

    function DQ3(A) {
        if (Cv.string(A) && Cv.inArray(A, ["and", "or", "eor"])) this.options.bandBoolOp = A;
        else throw Cv.invalidParameterError("boolOp", "one of: and, or, eor", A);
        return this
    }
    HDB.exports = function(A) {
        Object.assign(A.prototype, {
            removeAlpha: WQ3,
            ensureAlpha: KQ3,
            extractChannel: VQ3,
            joinChannel: HQ3,
            bandbool: DQ3
        }), A.bool = IQ3
    }
});

var VDB = U((yKG, KDB) => {
    var e03 = neA(),
        jg = Dv(),
        WDB = {
            multiband: "multiband",
            "b-w": "b-w",
            bw: "b-w",
            cmyk: "cmyk",
            srgb: "srgb"
        };

    function AQ3(A) {
        return this._setBackgroundColourOption("tint", A), this
    }

    function QQ3(A) {
        return this.options.greyscale = jg.bool(A) ? A : !0, this
    }

    function BQ3(A) {
        return this.greyscale(A)
    }

    function GQ3(A) {
        if (!jg.string(A)) throw jg.invalidParameterError("colourspace", "string", A);
        return this.options.colourspacePipeline = A, this
    }

    function ZQ3(A) {
        return this.pipelineColourspace(A)
    }

    function YQ3(A) {
        if (!jg.string(A)) throw jg.invalidParameterError("colourspace", "string", A);
        return this.options.colourspace = A, this
    }

    function JQ3(A) {
        return this.toColourspace(A)
    }

    function XQ3(A, Q) {
        if (jg.defined(Q))
            if (jg.object(Q) || jg.string(Q)) {
                let B = e03(Q);
                this.options[A] = [B.red(), B.green(), B.blue(), Math.round(B.alpha() * 255)]
            } else throw jg.invalidParameterError("background", "object or string", Q)
    }
    KDB.exports = function(A) {
        Object.assign(A.prototype, {
            tint: AQ3,
            greyscale: QQ3,
            grayscale: BQ3,
            pipelineColourspace: GQ3,
            pipelineColorspace: ZQ3,
            toColourspace: YQ3,
            toColorspace: JQ3,
            _setBackgroundColourOption: XQ3
        }), A.colourspace = WDB, A.colorspace = WDB
    }
});

var UDB = U((kKG, $DB) => {
    var Ui1 = LA("node:path"),
        K1 = Dv(),
        kYA = YLA(),
        FDB = new Map([
            ["heic", "heif"],
            ["heif", "heif"],
            ["avif", "avif"],
            ["jpeg", "jpeg"],
            ["jpg", "jpeg"],
            ["jpe", "jpeg"],
            ["tile", "tile"],
            ["dz", "tile"],
            ["png", "png"],
            ["raw", "raw"],
            ["tiff", "tiff"],
            ["tif", "tiff"],
            ["webp", "webp"],
            ["gif", "gif"],
            ["jp2", "jp2"],
            ["jpx", "jp2"],
            ["j2k", "jp2"],
            ["j2c", "jp2"],
            ["jxl", "jxl"]
        ]),
        FQ3 = /\.(jp[2x]|j2[kc])$/i,
        EDB = () => Error("JP2 output requires libvips with support for OpenJPEG"),
        zDB = (A) => 1 << 31 - Math.clz32(Math.ceil(Math.log2(A)));

    function EQ3(A, Q) {
        let B;
        if (!K1.string(A)) B = Error("Missing output file path");
        else if (K1.string(this.options.input.file) && Ui1.resolve(this.options.input.file) === Ui1.resolve(A)) B = Error("Cannot use same file for input and output");
        else if (FQ3.test(Ui1.extname(A)) && !this.constructor.format.jp2k.output.file) B = EDB();
        if (B)
            if (K1.fn(Q)) Q(B);
            else return Promise.reject(B);
        else {
            this.options.fileOut = A;
            let G = Error();
            return this._pipeline(Q, G)
        }
        return this
    }

    function zQ3(A, Q) {
        if (K1.object(A)) this._setBooleanOption("resolveWithObject", A.resolveWithObject);
        else if (this.options.resolveWithObject) this.options.resolveWithObject = !1;
        this.options.fileOut = "";
        let B = Error();
        return this._pipeline(K1.fn(A) ? A : Q, B)
    }

    function CQ3() {
        return this.options.keepMetadata |= 1, this
    }

    function $Q3(A) {
        if (K1.object(A))
            for (let [Q, B] of Object.entries(A))
                if (K1.object(B))
                    for (let [G, Z] of Object.entries(B))
                        if (K1.string(Z)) this.options.withExif[`exif-${Q.toLowerCase()}-${G}`] = Z;
                        else throw K1.invalidParameterError(`${Q}.${G}`, "string", Z);
        else throw K1.invalidParameterError(Q, "object", B);
        else throw K1.invalidParameterError("exif", "object", A);
        return this.options.withExifMerge = !1, this.keepExif()
    }

    function UQ3(A) {
        return this.withExif(A), this.options.withExifMerge = !0, this
    }

    function wQ3() {
        return this.options.keepMetadata |= 8, this
    }

    function qQ3(A, Q) {
        if (K1.string(A)) this.options.withIccProfile = A;
        else throw K1.invalidParameterError("icc", "string", A);
        if (this.keepIccProfile(), K1.object(Q)) {
            if (K1.defined(Q.attach))
                if (K1.bool(Q.attach)) {
                    if (!Q.attach) this.options.keepMetadata &= -9
                } else throw K1.invalidParameterError("attach", "boolean", Q.attach)
        }
        return this
    }

    function NQ3() {
        return this.options.keepMetadata = 31, this
    }

    function LQ3(A) {
        if (this.keepMetadata(), this.withIccProfile("srgb"), K1.object(A)) {
            if (K1.defined(A.orientation))
                if (K1.integer(A.orientation) && K1.inRange(A.orientation, 1, 8)) this.options.withMetadataOrientation = A.orientation;
                else throw K1.invalidParameterError("orientation", "integer between 1 and 8", A.orientation);
            if (K1.defined(A.density))
                if (K1.number(A.density) && A.density > 0) this.options.withMetadataDensity = A.density;
                else throw K1.invalidParameterError("density", "positive number", A.density);
            if (K1.defined(A.icc)) this.withIccProfile(A.icc);
            if (K1.defined(A.exif)) this.withExifMerge(A.exif)
        }
        return this
    }

    function OQ3(A, Q) {
        let B = FDB.get((K1.object(A) && K1.string(A.id) ? A.id : A).toLowerCase());
        if (!B) throw K1.invalidParameterError("format", `one of: ${[...FDB.keys()].join(", ")}`, A);
        return this[B](Q)
    }

    function MQ3(A) {
        if (K1.object(A)) {
            if (K1.defined(A.quality))
                if (K1.integer(A.quality) && K1.inRange(A.quality, 1, 100)) this.options.jpegQuality = A.quality;
                else throw K1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
            if (K1.defined(A.progressive)) this._setBooleanOption("jpegProgressive", A.progressive);
            if (K1.defined(A.chromaSubsampling))
                if (K1.string(A.chromaSubsampling) && K1.inArray(A.chromaSubsampling, ["4:2:0", "4:4:4"])) this.options.jpegChromaSubsampling = A.chromaSubsampling;
                else throw K1.invalidParameterError("chromaSubsampling", "one of: 4:2:0, 4:4:4", A.chromaSubsampling);
            let Q = K1.bool(A.optimizeCoding) ? A.optimizeCoding : A.optimiseCoding;
            if (K1.defined(Q)) this._setBooleanOption("jpegOptimiseCoding", Q);
            if (K1.defined(A.mozjpeg))
                if (K1.bool(A.mozjpeg)) {
                    if (A.mozjpeg) this.options.jpegTrellisQuantisation = !0, this.options.jpegOvershootDeringing = !0, this.options.jpegOptimiseScans = !0, this.options.jpegProgressive = !0, this.options.jpegQuantisationTable = 3
                } else throw K1.invalidParameterError("mozjpeg", "boolean", A.mozjpeg);
            let B = K1.bool(A.trellisQuantization) ? A.trellisQuantization : A.trellisQuantisation;
            if (K1.defined(B)) this._setBooleanOption("jpegTrellisQuantisation", B);
            if (K1.defined(A.overshootDeringing)) this._setBooleanOption("jpegOvershootDeringing", A.overshootDeringing);
            let G = K1.bool(A.optimizeScans) ? A.optimizeScans : A.optimiseScans;
            if (K1.defined(G)) {
                if (this._setBooleanOption("jpegOptimiseScans", G), G) this.options.jpegProgressive = !0
            }
            let Z = K1.number(A.quantizationTable) ? A.quantizationTable : A.quantisationTable;
            if (K1.defined(Z))
                if (K1.integer(Z) && K1.inRange(Z, 0, 8)) this.options.jpegQuantisationTable = Z;
                else throw K1.invalidParameterError("quantisationTable", "integer between 0 and 8", Z)
        }
        return this._updateFormatOut("jpeg", A)
    }

    function RQ3(A) {
        if (K1.object(A)) {
            if (K1.defined(A.progressive)) this._setBooleanOption("pngProgressive", A.progressive);
            if (K1.defined(A.compressionLevel))
                if (K1.integer(A.compressionLevel) && K1.inRange(A.compressionLevel, 0, 9)) this.options.pngCompressionLevel = A.compressionLevel;
                else throw K1.invalidParameterError("compressionLevel", "integer between 0 and 9", A.compressionLevel);
            if (K1.defined(A.adaptiveFiltering)) this._setBooleanOption("pngAdaptiveFiltering", A.adaptiveFiltering);
            let Q = A.colours || A.colors;
            if (K1.defined(Q))
                if (K1.integer(Q) && K1.inRange(Q, 2, 256)) this.options.pngBitdepth = zDB(Q);
                else throw K1.invalidParameterError("colours", "integer between 2 and 256", Q);
            if (K1.defined(A.palette)) this._setBooleanOption("pngPalette", A.palette);
            else if ([A.quality, A.effort, A.colours, A.colors, A.dither].some(K1.defined)) this._setBooleanOption("pngPalette", !0);
            if (this.options.pngPalette) {
                if (K1.defined(A.quality))
                    if (K1.integer(A.quality) && K1.inRange(A.quality, 0, 100)) this.options.pngQuality = A.quality;
                    else throw K1.invalidParameterError("quality", "integer between 0 and 100", A.quality);
                if (K1.defined(A.effort))
                    if (K1.integer(A.effort) && K1.inRange(A.effort, 1, 10)) this.options.pngEffort = A.effort;
                    else throw K1.invalidParameterError("effort", "integer between 1 and 10", A.effort);
                if (K1.defined(A.dither))
                    if (K1.number(A.dither) && K1.inRange(A.dither, 0, 1)) this.options.pngDither = A.dither;
                    else throw K1.invalidParameterError("dither", "number between 0.0 and 1.0", A.dither)
            }
        }
        return this._updateFormatOut("png", A)
    }

    function _Q3(A) {
        if (K1.object(A)) {
            if (K1.defined(A.quality))
                if (K1.integer(A.quality) && K1.inRange(A.quality, 1, 100)) this.options.webpQuality = A.quality;
                else throw K1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
            if (K1.defined(A.alphaQuality))
                if (K1.integer(A.alphaQuality) && K1.inRange(A.alphaQuality, 0, 100)) this.options.webpAlphaQuality = A.alphaQuality;
                else throw K1.invalidParameterError("alphaQuality", "integer between 0 and 100", A.alphaQuality);
            if (K1.defined(A.lossless)) this._setBooleanOption("webpLossless", A.lossless);
            if (K1.defined(A.nearLossless)) this._setBooleanOption("webpNearLossless", A.nearLossless);
            if (K1.defined(A.smartSubsample)) this._setBooleanOption("webpSmartSubsample", A.smartSubsample);
            if (K1.defined(A.preset))
                if (K1.string(A.preset) && K1.inArray(A.preset, ["default", "photo", "picture", "drawing", "icon", "text"])) this.options.webpPreset = A.preset;
                else throw K1.invalidParameterError("preset", "one of: default, photo, picture, drawing, icon, text", A.preset);
            if (K1.defined(A.effort))
                if (K1.integer(A.effort) && K1.inRange(A.effort, 0, 6)) this.options.webpEffort = A.effort;
                else throw K1.invalidParameterError("effort", "integer between 0 and 6", A.effort);
            if (K1.defined(A.minSize)) this._setBooleanOption("webpMinSize", A.minSize);
            if (K1.defined(A.mixed)) this._setBooleanOption("webpMixed", A.mixed)
        }
        return CDB(A, this.options), this._updateFormatOut("webp", A)
    }

    function jQ3(A) {
        if (K1.object(A)) {
            if (K1.defined(A.reuse)) this._setBooleanOption("gifReuse", A.reuse);
            if (K1.defined(A.progressive)) this._setBooleanOption("gifProgressive", A.progressive);
            let Q = A.colours || A.colors;
            if (K1.defined(Q))
                if (K1.integer(Q) && K1.inRange(Q, 2, 256)) this.options.gifBitdepth = zDB(Q);
                else throw K1.invalidParameterError("colours", "integer between 2 and 256", Q);
            if (K1.defined(A.effort))
                if (K1.number(A.effort) && K1.inRange(A.effort, 1, 10)) this.options.gifEffort = A.effort;
                else throw K1.invalidParameterError("effort", "integer between 1 and 10", A.effort);
            if (K1.defined(A.dither))
                if (K1.number(A.dither) && K1.inRange(A.dither, 0, 1)) this.options.gifDither = A.dither;
                else throw K1.invalidParameterError("dither", "number between 0.0 and 1.0", A.dither);
            if (K1.defined(A.interFrameMaxError))
                if (K1.number(A.interFrameMaxError) && K1.inRange(A.interFrameMaxError, 0, 32)) this.options.gifInterFrameMaxError = A.interFrameMaxError;
                else throw K1.invalidParameterError("interFrameMaxError", "number between 0.0 and 32.0", A.interFrameMaxError);
            if (K1.defined(A.interPaletteMaxError))
                if (K1.number(A.interPaletteMaxError) && K1.inRange(A.interPaletteMaxError, 0, 256)) this.options.gifInterPaletteMaxError = A.interPaletteMaxError;
                else throw K1.invalidParameterError("interPaletteMaxError", "number between 0.0 and 256.0", A.interPaletteMaxError)
        }
        return CDB(A, this.options), this._updateFormatOut("gif", A)
    }

    function TQ3(A) {
        if (!this.constructor.format.jp2k.output.buffer) throw EDB();
        if (K1.object(A)) {
            if (K1.defined(A.quality))
                if (K1.integer(A.quality) && K1.inRange(A.quality, 1, 100)) this.options.jp2Quality = A.quality;
                else throw K1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
            if (K1.defined(A.lossless))
                if (K1.bool(A.lossless)) this.options.jp2Lossless = A.lossless;
                else throw K1.invalidParameterError("lossless", "boolean", A.lossless);
            if (K1.defined(A.tileWidth))
                if (K1.integer(A.tileWidth) && K1.inRange(A.tileWidth, 1, 32768)) this.options.jp2TileWidth = A.tileWidth;
                else throw K1.invalidParameterError("tileWidth", "integer between 1 and 32768", A.tileWidth);
            if (K1.defined(A.tileHeight))
                if (K1.integer(A.tileHeight) && K1.inRange(A.tileHeight, 1, 32768)) this.options.jp2TileHeight = A.tileHeight;
                else throw K1.invalidParameterError("tileHeight", "integer between 1 and 32768", A.tileHeight);
            if (K1.defined(A.chromaSubsampling))
                if (K1.string(A.chromaSubsampling) && K1.inArray(A.chromaSubsampling, ["4:2:0", "4:4:4"])) this.options.jp2ChromaSubsampling = A.chromaSubsampling;
                else throw K1.invalidParameterError("chromaSubsampling", "one of: 4:2:0, 4:4:4", A.chromaSubsampling)
        }
        return this._updateFormatOut("jp2", A)
    }

    function CDB(A, Q) {
        if (K1.object(A) && K1.defined(A.loop))
            if (K1.integer(A.loop) && K1.inRange(A.loop, 0, 65535)) Q.loop = A.loop;
            else throw K1.invalidParameterError("loop", "integer between 0 and 65535", A.loop);
        if (K1.object(A) && K1.defined(A.delay))
            if (K1.integer(A.delay) && K1.inRange(A.delay, 0, 65535)) Q.delay = [A.delay];
            else if (Array.isArray(A.delay) && A.delay.every(K1.integer) && A.delay.every((B) => K1.inRange(B, 0, 65535))) Q.delay = A.delay;
        else throw K1.invalidParameterError("delay", "integer or an array of integers between 0 and 65535", A.delay)
    }

    function PQ3(A) {
        if (K1.object(A)) {
            if (K1.defined(A.quality))
                if (K1.integer(A.quality) && K1.inRange(A.quality, 1, 100)) this.options.tiffQuality = A.quality;
                else throw K1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
            if (K1.defined(A.bitdepth))
                if (K1.integer(A.bitdepth) && K1.inArray(A.bitdepth, [1, 2, 4, 8])) this.options.tiffBitdepth = A.bitdepth;
                else throw K1.invalidParameterError("bitdepth", "1, 2, 4 or 8", A.bitdepth);
            if (K1.defined(A.tile)) this._setBooleanOption("tiffTile", A.tile);
            if (K1.defined(A.tileWidth))
                if (K1.integer(A.tileWidth) && A.tileWidth > 0) this.options.tiffTileWidth = A.tileWidth;
                else throw K1.invalidParameterError("tileWidth", "integer greater than zero", A.tileWidth);
            if (K1.defined(A.tileHeight))
                if (K1.integer(A.tileHeight) && A.tileHeight > 0) this.options.tiffTileHeight = A.tileHeight;
                else throw K1.invalidParameterError("tileHeight", "integer greater than zero", A.tileHeight);
            if (K1.defined(A.miniswhite)) this._setBooleanOption("tiffMiniswhite", A.miniswhite);
            if (K1.defined(A.pyramid)) this._setBooleanOption("tiffPyramid", A.pyramid);
            if (K1.defined(A.xres))
                if (K1.number(A.xres) && A.xres > 0) this.options.tiffXres = A.xres;
                else throw K1.invalidParameterError("xres", "number greater than zero", A.xres);
            if (K1.defined(A.yres))
                if (K1.number(A.yres) && A.yres > 0) this.options.tiffYres = A.yres;
                else throw K1.invalidParameterError("yres", "number greater than zero", A.yres);
            if (K1.defined(A.compression))
                if (K1.string(A.compression) && K1.inArray(A.compression, ["none", "jpeg", "deflate", "packbits", "ccittfax4", "lzw", "webp", "zstd", "jp2k"])) this.options.tiffCompression = A.compression;
                else throw K1.invalidParameterError("compression", "one of: none, jpeg, deflate, packbits, ccittfax4, lzw, webp, zstd, jp2k", A.compression);
            if (K1.defined(A.predictor))
                if (K1.string(A.predictor) && K1.inArray(A.predictor, ["none", "horizontal", "float"])) this.options.tiffPredictor = A.predictor;
                else throw K1.invalidParameterError("predictor", "one of: none, horizontal, float", A.predictor);
            if (K1.defined(A.resolutionUnit))
                if (K1.string(A.resolutionUnit) && K1.inArray(A.resolutionUnit, ["inch", "cm"])) this.options.tiffResolutionUnit = A.resolutionUnit;
                else throw K1.invalidParameterError("resolutionUnit", "one of: inch, cm", A.resolutionUnit)
        }
        return this._updateFormatOut("tiff", A)
    }

    function SQ3(A) {
        return this.heif({
            ...A,
            compression: "av1"
        })
    }

    function xQ3(A) {
        if (K1.object(A)) {
            if (K1.string(A.compression) && K1.inArray(A.compression, ["av1", "hevc"])) this.options.heifCompression = A.compression;
            else throw K1.invalidParameterError("compression", "one of: av1, hevc", A.compression);
            if (K1.defined(A.quality))
                if (K1.integer(A.quality) && K1.inRange(A.quality, 1, 100)) this.options.heifQuality = A.quality;
                else throw K1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
            if (K1.defined(A.lossless))
                if (K1.bool(A.lossless)) this.options.heifLossless = A.lossless;
                else throw K1.invalidParameterError("lossless", "boolean", A.lossless);
            if (K1.defined(A.effort))
                if (K1.integer(A.effort) && K1.inRange(A.effort, 0, 9)) this.options.heifEffort = A.effort;
                else throw K1.invalidParameterError("effort", "integer between 0 and 9", A.effort);
            if (K1.defined(A.chromaSubsampling))
                if (K1.string(A.chromaSubsampling) && K1.inArray(A.chromaSubsampling, ["4:2:0", "4:4:4"])) this.options.heifChromaSubsampling = A.chromaSubsampling;
                else throw K1.invalidParameterError("chromaSubsampling", "one of: 4:2:0, 4:4:4", A.chromaSubsampling);
            if (K1.defined(A.bitdepth))
                if (K1.integer(A.bitdepth) && K1.inArray(A.bitdepth, [8, 10, 12])) {
                    if (A.bitdepth !== 8 && this.constructor.versions.heif) throw K1.invalidParameterError("bitdepth when using prebuilt binaries", 8, A.bitdepth);
                    this.options.heifBitdepth = A.bitdepth
                } else throw K1.invalidParameterError("bitdepth", "8, 10 or 12", A.bitdepth)
        } else throw K1.invalidParameterError("options", "Object", A);
        return this._updateFormatOut("heif", A)
    }

    function yQ3(A) {
        if (K1.object(A)) {
            if (K1.defined(A.quality))
                if (K1.integer(A.quality) && K1.inRange(A.quality, 1, 100)) this.options.jxlDistance = A.quality >= 30 ? 0.1 + (100 - A.quality) * 0.09 : 0.017666666666666667 * A.quality * A.quality - 1.15 * A.quality + 25;
                else throw K1.invalidParameterError("quality", "integer between 1 and 100", A.quality);
            else if (K1.defined(A.distance))
                if (K1.number(A.distance) && K1.inRange(A.distance, 0, 15)) this.options.jxlDistance = A.distance;
                else throw K1.invalidParameterError("distance", "number between 0.0 and 15.0", A.distance);
            if (K1.defined(A.decodingTier))
                if (K1.integer(A.decodingTier) && K1.inRange(A.decodingTier, 0, 4)) this.options.jxlDecodingTier = A.decodingTier;
                else throw K1.invalidParameterError("decodingTier", "integer between 0 and 4", A.decodingTier);
            if (K1.defined(A.lossless))
                if (K1.bool(A.lossless)) this.options.jxlLossless = A.lossless;
                else throw K1.invalidParameterError("lossless", "boolean", A.lossless);
            if (K1.defined(A.effort))
                if (K1.integer(A.effort) && K1.inRange(A.effort, 3, 9)) this.options.jxlEffort = A.effort;
                else throw K1.invalidParameterError("effort", "integer between 3 and 9", A.effort)
        }
        return this._updateFormatOut("jxl", A)
    }

    function vQ3(A) {
        if (K1.object(A)) {
            if (K1.defined(A.depth))
                if (K1.string(A.depth) && K1.inArray(A.depth, ["char", "uchar", "short", "ushort", "int", "uint", "float", "complex", "double", "dpcomplex"])) this.options.rawDepth = A.depth;
                else throw K1.invalidParameterError("depth", "one of: char, uchar, short, ushort, int, uint, float, complex, double, dpcomplex", A.depth)
        }
        return this._updateFormatOut("raw")
    }

    function kQ3(A) {
        if (K1.object(A)) {
            if (K1.defined(A.size))
                if (K1.integer(A.size) && K1.inRange(A.size, 1, 8192)) this.options.tileSize = A.size;
                else throw K1.invalidParameterError("size", "integer between 1 and 8192", A.size);
            if (K1.defined(A.overlap))
                if (K1.integer(A.overlap) && K1.inRange(A.overlap, 0, 8192)) {
                    if (A.overlap > this.options.tileSize) throw K1.invalidParameterError("overlap", `<= size (${this.options.tileSize})`, A.overlap);
                    this.options.tileOverlap = A.overlap
                } else throw K1.invalidParameterError("overlap", "integer between 0 and 8192", A.overlap);
            if (K1.defined(A.container))
                if (K1.string(A.container) && K1.inArray(A.container, ["fs", "zip"])) this.options.tileContainer = A.container;
                else throw K1.invalidParameterError("container", "one of: fs, zip", A.container);
            if (K1.defined(A.layout))
                if (K1.string(A.layout) && K1.inArray(A.layout, ["dz", "google", "iiif", "iiif3", "zoomify"])) this.options.tileLayout = A.layout;
                else throw K1.invalidParameterError("layout", "one of: dz, google, iiif, iiif3, zoomify", A.layout);
            if (K1.defined(A.angle))
                if (K1.integer(A.angle) && !(A.angle % 90)) this.options.tileAngle = A.angle;
                else throw K1.invalidParameterError("angle", "positive/negative multiple of 90", A.angle);
            if (this._setBackgroundColourOption("tileBackground", A.background), K1.defined(A.depth))
                if (K1.string(A.depth) && K1.inArray(A.depth, ["onepixel", "onetile", "one"])) this.options.tileDepth = A.depth;
                else throw K1.invalidParameterError("depth", "one of: onepixel, onetile, one", A.depth);
            if (K1.defined(A.skipBlanks))
                if (K1.integer(A.skipBlanks) && K1.inRange(A.skipBlanks, -1, 65535)) this.options.tileSkipBlanks = A.skipBlanks;
                else throw K1.invalidParameterError("skipBlanks", "integer between -1 and 255/65535", A.skipBlanks);
            else if (K1.defined(A.layout) && A.layout === "google") this.options.tileSkipBlanks = 5;
            let Q = K1.bool(A.center) ? A.center : A.centre;
            if (K1.defined(Q)) this._setBooleanOption("tileCentre", Q);
            if (K1.defined(A.id))
                if (K1.string(A.id)) this.options.tileId = A.id;
                else throw K1.invalidParameterError("id", "string", A.id);
            if (K1.defined(A.basename))
                if (K1.string(A.basename)) this.options.tileBasename = A.basename;
                else throw K1.invalidParameterError("basename", "string", A.basename)
        }
        if (K1.inArray(this.options.formatOut, ["jpeg", "png", "webp"])) this.options.tileFormat = this.options.formatOut;
        else if (this.options.formatOut !== "input") throw K1.invalidParameterError("format", "one of: jpeg, png, webp", this.options.formatOut);
        return this._updateFormatOut("dz")
    }

    function bQ3(A) {
        if (!K1.plainObject(A)) throw K1.invalidParameterError("options", "object", A);
        if (K1.integer(A.seconds) && K1.inRange(A.seconds, 0, 3600)) this.options.timeoutSeconds = A.seconds;
        else throw K1.invalidParameterError("seconds", "integer between 0 and 3600", A.seconds);
        return this
    }

    function fQ3(A, Q) {
        if (!(K1.object(Q) && Q.force === !1)) this.options.formatOut = A;
        return this
    }

    function hQ3(A, Q) {
        if (K1.bool(Q)) this.options[A] = Q;
        else throw K1.invalidParameterError(A, "boolean", Q)
    }

    function gQ3() {
        if (!this.options.streamOut) {
            this.options.streamOut = !0;
            let A = Error();
            this._pipeline(void 0, A)
        }
    }

    function uQ3(A, Q) {
        if (typeof A === "function") {
            if (this._isStreamInput()) this.on("finish", () => {
                this._flattenBufferIn(), kYA.pipeline(this.options, (B, G, Z) => {
                    if (B) A(K1.nativeError(B, Q));
                    else A(null, G, Z)
                })
            });
            else kYA.pipeline(this.options, (B, G, Z) => {
                if (B) A(K1.nativeError(B, Q));
                else A(null, G, Z)
            });
            return this
        } else if (this.options.streamOut) {
            if (this._isStreamInput()) {
                if (this.once("finish", () => {
                        this._flattenBufferIn(), kYA.pipeline(this.options, (B, G, Z) => {
                            if (B) this.emit("error", K1.nativeError(B, Q));
                            else this.emit("info", Z), this.push(G);
                            this.push(null), this.on("end", () => this.emit("close"))
                        })
                    }), this.streamInFinished) this.emit("finish")
            } else kYA.pipeline(this.options, (B, G, Z) => {
                if (B) this.emit("error", K1.nativeError(B, Q));
                else this.emit("info", Z), this.push(G);
                this.push(null), this.on("end", () => this.emit("close"))
            });
            return this
        } else if (this._isStreamInput()) return new Promise((B, G) => {
            this.once("finish", () => {
                this._flattenBufferIn(), kYA.pipeline(this.options, (Z, Y, J) => {
                    if (Z) G(K1.nativeError(Z, Q));
                    else if (this.options.resolveWithObject) B({
                        data: Y,
                        info: J
                    });
                    else B(Y)
                })
            })
        });
        else return new Promise((B, G) => {
            kYA.pipeline(this.options, (Z, Y, J) => {
                if (Z) G(K1.nativeError(Z, Q));
                else if (this.options.resolveWithObject) B({
                    data: Y,
                    info: J
                });
                else B(Y)
            })
        })
    }
    $DB.exports = function(A) {
        Object.assign(A.prototype, {
            toFile: EQ3,
            toBuffer: zQ3,
            keepExif: CQ3,
            withExif: $Q3,
            withExifMerge: UQ3,
            keepIccProfile: wQ3,
            withIccProfile: qQ3,
            keepMetadata: NQ3,
            withMetadata: LQ3,
            toFormat: OQ3,
            jpeg: MQ3,
            jp2: TQ3,
            png: RQ3,
            webp: _Q3,
            tiff: PQ3,
            avif: SQ3,
            heif: xQ3,
            jxl: yQ3,
            gif: jQ3,
            raw: vQ3,
            tile: kQ3,
            timeout: bQ3,
            _updateFormatOut: fQ3,
            _setBooleanOption: hQ3,
            _read: gQ3,
            _pipeline: uQ3
        })
    }
});

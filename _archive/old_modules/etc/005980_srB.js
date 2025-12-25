var srB = U((orB) => {
    Object.defineProperty(orB, "__esModule", {
        value: !0
    });
    orB.extendSubschemaMode = orB.extendSubschemaData = orB.getSubschema = void 0;
    var Ik = m8(),
        arB = $7();

    function jl3(A, {
        keyword: Q,
        schemaProp: B,
        schema: G,
        schemaPath: Z,
        errSchemaPath: Y,
        topSchemaRef: J
    }) {
        if (Q !== void 0 && G !== void 0) throw Error('both "keyword" and "schema" passed, only one allowed');
        if (Q !== void 0) {
            let X = A.schema[Q];
            return B === void 0 ? {
                schema: X,
                schemaPath: Ik._`${A.schemaPath}${(0,Ik.getProperty)(Q)}`,
                errSchemaPath: `${A.errSchemaPath}/${Q}`
            } : {
                schema: X[B],
                schemaPath: Ik._`${A.schemaPath}${(0,Ik.getProperty)(Q)}${(0,Ik.getProperty)(B)}`,
                errSchemaPath: `${A.errSchemaPath}/${Q}/${(0,arB.escapeFragment)(B)}`
            }
        }
        if (G !== void 0) {
            if (Z === void 0 || Y === void 0 || J === void 0) throw Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
            return {
                schema: G,
                schemaPath: Z,
                topSchemaRef: J,
                errSchemaPath: Y
            }
        }
        throw Error('either "keyword" or "schema" must be passed')
    }
    orB.getSubschema = jl3;

    function Tl3(A, Q, {
        dataProp: B,
        dataPropType: G,
        data: Z,
        dataTypes: Y,
        propertyName: J
    }) {
        if (Z !== void 0 && B !== void 0) throw Error('both "data" and "dataProp" passed, only one allowed');
        let {
            gen: X
        } = Q;
        if (B !== void 0) {
            let {
                errorPath: W,
                dataPathArr: K,
                opts: V
            } = Q, H = X.let("data", Ik._`${Q.data}${(0,Ik.getProperty)(B)}`, !0);
            I(H), A.errorPath = Ik.str`${W}${(0,arB.getErrorPath)(B,G,V.jsPropertySyntax)}`, A.parentDataProperty = Ik._`${B}`, A.dataPathArr = [...K, A.parentDataProperty]
        }
        if (Z !== void 0) {
            let W = Z instanceof Ik.Name ? Z : X.let("data", Z, !0);
            if (I(W), J !== void 0) A.propertyName = J
        }
        if (Y) A.dataTypes = Y;

        function I(W) {
            A.data = W, A.dataLevel = Q.dataLevel + 1, A.dataTypes = [], Q.definedProperties = new Set, A.parentData = Q.data, A.dataNames = [...Q.dataNames, W]
        }
    }
    orB.extendSubschemaData = Tl3;

    function Pl3(A, {
        jtdDiscriminator: Q,
        jtdMetadata: B,
        compositeRule: G,
        createErrors: Z,
        allErrors: Y
    }) {
        if (G !== void 0) A.compositeRule = G;
        if (Z !== void 0) A.createErrors = Z;
        if (Y !== void 0) A.allErrors = Y;
        A.jtdDiscriminator = Q, A.jtdMetadata = B
    }
    orB.extendSubschemaMode = Pl3
});

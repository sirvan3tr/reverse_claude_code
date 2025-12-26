var GC2 = U((c8, BC2) => {
    var EL = MZ1();
    BC2.exports = c8 = EL.descriptor = EL.Root.fromJSON(sI0()).lookup(".google.protobuf");
    var {
        Namespace: sz2,
        Root: BxA,
        Enum: om,
        Type: sk,
        Field: to,
        MapField: yw5,
        OneOf: RZ1,
        Service: GxA,
        Method: _Z1
    } = EL;
    BxA.fromDescriptor = function(Q) {
        if (typeof Q.length === "number") Q = c8.FileDescriptorSet.decode(Q);
        var B = new BxA;
        if (Q.file) {
            var G, Z;
            for (var Y = 0, J; Y < Q.file.length; ++Y) {
                if (Z = B, (G = Q.file[Y]).package && G.package.length) Z = B.define(G.package);
                var X = pw5(G);
                if (G.name && G.name.length) B.files.push(Z.filename = G.name);
                if (G.messageType)
                    for (J = 0; J < G.messageType.length; ++J) Z.add(sk.fromDescriptor(G.messageType[J], X));
                if (G.enumType)
                    for (J = 0; J < G.enumType.length; ++J) Z.add(om.fromDescriptor(G.enumType[J], X));
                if (G.extension)
                    for (J = 0; J < G.extension.length; ++J) Z.add(to.fromDescriptor(G.extension[J], X));
                if (G.service)
                    for (J = 0; J < G.service.length; ++J) Z.add(GxA.fromDescriptor(G.service[J], X));
                var I = LVA(G.options, c8.FileOptions);
                if (I) {
                    var W = Object.keys(I);
                    for (J = 0; J < W.length; ++J) Z.setOption(W[J], I[W[J]])
                }
            }
        }
        return B.resolveAll()
    };
    BxA.prototype.toDescriptor = function(Q) {
        var B = c8.FileDescriptorSet.create();
        return tz2(this, B.file, Q), B
    };

    function tz2(A, Q, B) {
        var G = c8.FileDescriptorProto.create({
            name: A.filename || (A.fullName.substring(1).replace(/\./g, "_") || "root") + ".proto"
        });
        if (cw5(B, G), !(A instanceof BxA)) G.package = A.fullName.substring(1);
        for (var Z = 0, Y; Z < A.nestedArray.length; ++Z)
            if ((Y = A._nestedArray[Z]) instanceof sk) G.messageType.push(Y.toDescriptor(B));
            else if (Y instanceof om) G.enumType.push(Y.toDescriptor());
        else if (Y instanceof to) G.extension.push(Y.toDescriptor(B));
        else if (Y instanceof GxA) G.service.push(Y.toDescriptor());
        else if (Y instanceof sz2) tz2(Y, Q, B);
        if (G.options = OVA(A.options, c8.FileOptions), G.messageType.length + G.enumType.length + G.extension.length + G.service.length) Q.push(G)
    }
    var vw5 = 0;
    sk.fromDescriptor = function(Q, B, G) {
        if (typeof Q.length === "number") Q = c8.DescriptorProto.decode(Q);
        var Z = new sk(Q.name.length ? Q.name : "Type" + vw5++, LVA(Q.options, c8.MessageOptions)),
            Y;
        if (!G) Z._edition = B;
        if (Q.oneofDecl)
            for (Y = 0; Y < Q.oneofDecl.length; ++Y) Z.add(RZ1.fromDescriptor(Q.oneofDecl[Y]));
        if (Q.field)
            for (Y = 0; Y < Q.field.length; ++Y) {
                var J = to.fromDescriptor(Q.field[Y], B, !0);
                if (Z.add(J), Q.field[Y].hasOwnProperty("oneofIndex")) Z.oneofsArray[Q.field[Y].oneofIndex].add(J)
            }
        if (Q.extension)
            for (Y = 0; Y < Q.extension.length; ++Y) Z.add(to.fromDescriptor(Q.extension[Y], B, !0));
        if (Q.nestedType) {
            for (Y = 0; Y < Q.nestedType.length; ++Y)
                if (Z.add(sk.fromDescriptor(Q.nestedType[Y], B, !0)), Q.nestedType[Y].options && Q.nestedType[Y].options.mapEntry) Z.setOption("map_entry", !0)
        }
        if (Q.enumType)
            for (Y = 0; Y < Q.enumType.length; ++Y) Z.add(om.fromDescriptor(Q.enumType[Y], B, !0));
        if (Q.extensionRange && Q.extensionRange.length) {
            Z.extensions = [];
            for (Y = 0; Y < Q.extensionRange.length; ++Y) Z.extensions.push([Q.extensionRange[Y].start, Q.extensionRange[Y].end])
        }
        if (Q.reservedRange && Q.reservedRange.length || Q.reservedName && Q.reservedName.length) {
            if (Z.reserved = [], Q.reservedRange)
                for (Y = 0; Y < Q.reservedRange.length; ++Y) Z.reserved.push([Q.reservedRange[Y].start, Q.reservedRange[Y].end]);
            if (Q.reservedName)
                for (Y = 0; Y < Q.reservedName.length; ++Y) Z.reserved.push(Q.reservedName[Y])
        }
        return Z
    };
    sk.prototype.toDescriptor = function(Q) {
        var B = c8.DescriptorProto.create({
                name: this.name
            }),
            G;
        for (G = 0; G < this.fieldsArray.length; ++G) {
            var Z;
            if (B.field.push(Z = this._fieldsArray[G].toDescriptor(Q)), this._fieldsArray[G] instanceof yw5) {
                var Y = tI0(this._fieldsArray[G].keyType, this._fieldsArray[G].resolvedKeyType, !1),
                    J = tI0(this._fieldsArray[G].type, this._fieldsArray[G].resolvedType, !1),
                    X = J === 11 || J === 14 ? this._fieldsArray[G].resolvedType && QC2(this.parent, this._fieldsArray[G].resolvedType) || this._fieldsArray[G].type : void 0;
                B.nestedType.push(c8.DescriptorProto.create({
                    name: Z.typeName,
                    field: [c8.FieldDescriptorProto.create({
                        name: "key",
                        number: 1,
                        label: 1,
                        type: Y
                    }), c8.FieldDescriptorProto.create({
                        name: "value",
                        number: 2,
                        label: 1,
                        type: J,
                        typeName: X
                    })],
                    options: c8.MessageOptions.create({
                        mapEntry: !0
                    })
                }))
            }
        }
        for (G = 0; G < this.oneofsArray.length; ++G) B.oneofDecl.push(this._oneofsArray[G].toDescriptor());
        for (G = 0; G < this.nestedArray.length; ++G)
            if (this._nestedArray[G] instanceof to) B.field.push(this._nestedArray[G].toDescriptor(Q));
            else if (this._nestedArray[G] instanceof sk) B.nestedType.push(this._nestedArray[G].toDescriptor(Q));
        else if (this._nestedArray[G] instanceof om) B.enumType.push(this._nestedArray[G].toDescriptor());
        if (this.extensions)
            for (G = 0; G < this.extensions.length; ++G) B.extensionRange.push(c8.DescriptorProto.ExtensionRange.create({
                start: this.extensions[G][0],
                end: this.extensions[G][1]
            }));
        if (this.reserved)
            for (G = 0; G < this.reserved.length; ++G)
                if (typeof this.reserved[G] === "string") B.reservedName.push(this.reserved[G]);
                else B.reservedRange.push(c8.DescriptorProto.ReservedRange.create({
                    start: this.reserved[G][0],
                    end: this.reserved[G][1]
                }));
        return B.options = OVA(this.options, c8.MessageOptions), B
    };
    var kw5 = /^(?![eE])[0-9]*(?:\.[0-9]*)?(?:[eE][+-]?[0-9]+)?$/;
    to.fromDescriptor = function(Q, B, G) {
        if (typeof Q.length === "number") Q = c8.DescriptorProto.decode(Q);
        if (typeof Q.number !== "number") throw Error("missing field id");
        var Z;
        if (Q.typeName && Q.typeName.length) Z = Q.typeName;
        else Z = uw5(Q.type);
        var Y;
        switch (Q.label) {
            case 1:
                Y = void 0;
                break;
            case 2:
                Y = "required";
                break;
            case 3:
                Y = "repeated";
                break;
            default:
                throw Error("illegal label: " + Q.label)
        }
        var J = Q.extendee;
        if (Q.extendee !== void 0) J = J.length ? J : void 0;
        var X = new to(Q.name.length ? Q.name : "field" + Q.number, Q.number, Z, Y, J);
        if (!G) X._edition = B;
        if (X.options = LVA(Q.options, c8.FieldOptions), Q.proto3_optional) X.options.proto3_optional = !0;
        if (Q.defaultValue && Q.defaultValue.length) {
            var I = Q.defaultValue;
            switch (I) {
                case "true":
                case "TRUE":
                    I = !0;
                    break;
                case "false":
                case "FALSE":
                    I = !1;
                    break;
                default:
                    var W = kw5.exec(I);
                    if (W) I = parseInt(I);
                    break
            }
            X.setOption("default", I)
        }
        if (mw5(Q.type)) {
            if (B === "proto3") {
                if (Q.options && !Q.options.packed) X.setOption("packed", !1)
            } else if ((!B || B === "proto2") && Q.options && Q.options.packed) X.setOption("packed", !0)
        }
        return X
    };
    to.prototype.toDescriptor = function(Q) {
        var B = c8.FieldDescriptorProto.create({
            name: this.name,
            number: this.id
        });
        if (this.map) B.type = 11, B.typeName = EL.util.ucFirst(this.name), B.label = 3;
        else {
            switch (B.type = tI0(this.type, this.resolve().resolvedType, this.delimited)) {
                case 10:
                case 11:
                case 14:
                    B.typeName = this.resolvedType ? QC2(this.parent, this.resolvedType) : this.type;
                    break
            }
            if (this.rule === "repeated") B.label = 3;
            else if (this.required && Q === "proto2") B.label = 2;
            else B.label = 1
        }
        if (B.extendee = this.extensionField ? this.extensionField.parent.fullName : this.extend, this.partOf) {
            if ((B.oneofIndex = this.parent.oneofsArray.indexOf(this.partOf)) < 0) throw Error("missing oneof")
        }
        if (this.options) {
            if (B.options = OVA(this.options, c8.FieldOptions), this.options.default != null) B.defaultValue = String(this.options.default);
            if (this.options.proto3_optional) B.proto3_optional = !0
        }
        if (Q === "proto3") {
            if (!this.packed)(B.options || (B.options = c8.FieldOptions.create())).packed = !1
        } else if ((!Q || Q === "proto2") && this.packed)(B.options || (B.options = c8.FieldOptions.create())).packed = !0;
        return B
    };
    var bw5 = 0;
    om.fromDescriptor = function(Q, B, G) {
        if (typeof Q.length === "number") Q = c8.EnumDescriptorProto.decode(Q);
        var Z = {};
        if (Q.value)
            for (var Y = 0; Y < Q.value.length; ++Y) {
                var J = Q.value[Y].name,
                    X = Q.value[Y].number || 0;
                Z[J && J.length ? J : "NAME" + X] = X
            }
        var I = new om(Q.name && Q.name.length ? Q.name : "Enum" + bw5++, Z, LVA(Q.options, c8.EnumOptions));
        if (!G) I._edition = B;
        return I
    };
    om.prototype.toDescriptor = function() {
        var Q = [];
        for (var B = 0, G = Object.keys(this.values); B < G.length; ++B) Q.push(c8.EnumValueDescriptorProto.create({
            name: G[B],
            number: this.values[G[B]]
        }));
        return c8.EnumDescriptorProto.create({
            name: this.name,
            value: Q,
            options: OVA(this.options, c8.EnumOptions)
        })
    };
    var fw5 = 0;
    RZ1.fromDescriptor = function(Q) {
        if (typeof Q.length === "number") Q = c8.OneofDescriptorProto.decode(Q);
        return new RZ1(Q.name && Q.name.length ? Q.name : "oneof" + fw5++)
    };
    RZ1.prototype.toDescriptor = function() {
        return c8.OneofDescriptorProto.create({
            name: this.name
        })
    };
    var hw5 = 0;
    GxA.fromDescriptor = function(Q, B, G) {
        if (typeof Q.length === "number") Q = c8.ServiceDescriptorProto.decode(Q);
        var Z = new GxA(Q.name && Q.name.length ? Q.name : "Service" + hw5++, LVA(Q.options, c8.ServiceOptions));
        if (!G) Z._edition = B;
        if (Q.method)
            for (var Y = 0; Y < Q.method.length; ++Y) Z.add(_Z1.fromDescriptor(Q.method[Y]));
        return Z
    };
    GxA.prototype.toDescriptor = function() {
        var Q = [];
        for (var B = 0; B < this.methodsArray.length; ++B) Q.push(this._methodsArray[B].toDescriptor());
        return c8.ServiceDescriptorProto.create({
            name: this.name,
            method: Q,
            options: OVA(this.options, c8.ServiceOptions)
        })
    };
    var gw5 = 0;
    _Z1.fromDescriptor = function(Q) {
        if (typeof Q.length === "number") Q = c8.MethodDescriptorProto.decode(Q);
        return new _Z1(Q.name && Q.name.length ? Q.name : "Method" + gw5++, "rpc", Q.inputType, Q.outputType, Boolean(Q.clientStreaming), Boolean(Q.serverStreaming), LVA(Q.options, c8.MethodOptions))
    };
    _Z1.prototype.toDescriptor = function() {
        return c8.MethodDescriptorProto.create({
            name: this.name,
            inputType: this.resolvedRequestType ? this.resolvedRequestType.fullName : this.requestType,
            outputType: this.resolvedResponseType ? this.resolvedResponseType.fullName : this.responseType,
            clientStreaming: this.requestStream,
            serverStreaming: this.responseStream,
            options: OVA(this.options, c8.MethodOptions)
        })
    };

    function uw5(A) {
        switch (A) {
            case 1:
                return "double";
            case 2:
                return "float";
            case 3:
                return "int64";
            case 4:
                return "uint64";
            case 5:
                return "int32";
            case 6:
                return "fixed64";
            case 7:
                return "fixed32";
            case 8:
                return "bool";
            case 9:
                return "string";
            case 12:
                return "bytes";
            case 13:
                return "uint32";
            case 15:
                return "sfixed32";
            case 16:
                return "sfixed64";
            case 17:
                return "sint32";
            case 18:
                return "sint64"
        }
        throw Error("illegal type: " + A)
    }

    function mw5(A) {
        switch (A) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
            case 6:
            case 7:
            case 8:
            case 13:
            case 14:
            case 15:
            case 16:
            case 17:
            case 18:
                return !0
        }
        return !1
    }

    function tI0(A, Q, B) {
        switch (A) {
            case "double":
                return 1;
            case "float":
                return 2;
            case "int64":
                return 3;
            case "uint64":
                return 4;
            case "int32":
                return 5;
            case "fixed64":
                return 6;
            case "fixed32":
                return 7;
            case "bool":
                return 8;
            case "string":
                return 9;
            case "bytes":
                return 12;
            case "uint32":
                return 13;
            case "sfixed32":
                return 15;
            case "sfixed64":
                return 16;
            case "sint32":
                return 17;
            case "sint64":
                return 18
        }
        if (Q instanceof om) return 14;
        if (Q instanceof sk) return B ? 10 : 11;
        throw Error("illegal type: " + A)
    }

    function ez2(A, Q) {
        var B = {};
        for (var G = 0, Z, Y; G < Q.fieldsArray.length; ++G) {
            if ((Y = (Z = Q._fieldsArray[G]).name) === "uninterpretedOption") continue;
            if (!Object.prototype.hasOwnProperty.call(A, Y)) continue;
            var J = dw5(Y);
            if (Z.resolvedType instanceof sk) B[J] = ez2(A[Y], Z.resolvedType);
            else if (Z.resolvedType instanceof om) B[J] = Z.resolvedType.valuesById[A[Y]];
            else B[J] = A[Y]
        }
        return B
    }

    function LVA(A, Q) {
        if (!A) return;
        return ez2(Q.toObject(A), Q)
    }

    function AC2(A, Q) {
        var B = {},
            G = Object.keys(A);
        for (var Z = 0; Z < G.length; ++Z) {
            var Y = G[Z],
                J = EL.util.camelCase(Y);
            if (!Object.prototype.hasOwnProperty.call(Q.fields, J)) continue;
            var X = Q.fields[J];
            if (X.resolvedType instanceof sk) B[J] = AC2(A[Y], X.resolvedType);
            else B[J] = A[Y];
            if (X.repeated && !Array.isArray(B[J])) B[J] = [B[J]]
        }
        return B
    }

    function OVA(A, Q) {
        if (!A) return;
        return Q.fromObject(AC2(A, Q))
    }

    function QC2(A, Q) {
        var B = A.fullName.split("."),
            G = Q.fullName.split("."),
            Z = 0,
            Y = 0,
            J = G.length - 1;
        if (!(A instanceof BxA) && Q instanceof sz2)
            while (Z < B.length && Y < J && B[Z] === G[Y]) {
                var X = Q.lookup(B[Z++], !0);
                if (X !== null && X !== Q) break;
                ++Y
            } else
                for (; Z < B.length && Y < J && B[Z] === G[Y]; ++Z, ++Y);
        return G.slice(Y).join(".")
    }

    function dw5(A) {
        return A.substring(0, 1) + A.substring(1).replace(/([A-Z])(?=[a-z]|$)/g, function(Q, B) {
            return "_" + B.toLowerCase()
        })
    }

    function pw5(A) {
        if (A.syntax === "editions") switch (A.edition) {
            case c8.Edition.EDITION_2023:
                return "2023";
            default:
                throw Error("Unsupported edition " + A.edition)
        }
        if (A.syntax === "proto3") return "proto3";
        return "proto2"
    }

    function cw5(A, Q) {
        if (!A) return;
        if (A === "proto2" || A === "proto3") Q.syntax = A;
        else switch (Q.syntax = "editions", A) {
            case "2023":
                Q.edition = c8.Edition.EDITION_2023;
                break;
            default:
                throw Error("Unsupported edition " + A)
        }
    }
});

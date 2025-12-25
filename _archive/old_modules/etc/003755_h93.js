var h93 = (A, Q) => {
        let B;
        switch (A.code) {
            case eQ.invalid_type:
                if (A.received === kB.undefined) B = "Required";
                else B = `Expected ${A.expected}, received ${A.received}`;
                break;
            case eQ.invalid_literal:
                B = `Invalid literal value, expected ${JSON.stringify(A.expected,i3.jsonStringifyReplacer)}`;
                break;
            case eQ.unrecognized_keys:
                B = `Unrecognized key(s) in object: ${i3.joinValues(A.keys,", ")}`;
                break;
            case eQ.invalid_union:
                B = "Invalid input";
                break;
            case eQ.invalid_union_discriminator:
                B = `Invalid discriminator value. Expected ${i3.joinValues(A.options)}`;
                break;
            case eQ.invalid_enum_value:
                B = `Invalid enum value. Expected ${i3.joinValues(A.options)}, received '${A.received}'`;
                break;
            case eQ.invalid_arguments:
                B = "Invalid function arguments";
                break;
            case eQ.invalid_return_type:
                B = "Invalid function return type";
                break;
            case eQ.invalid_date:
                B = "Invalid date";
                break;
            case eQ.invalid_string:
                if (typeof A.validation === "object")
                    if ("includes" in A.validation) {
                        if (B = `Invalid input: must include "${A.validation.includes}"`, typeof A.validation.position === "number") B = `${B} at one or more positions greater than or equal to ${A.validation.position}`
                    } else if ("startsWith" in A.validation) B = `Invalid input: must start with "${A.validation.startsWith}"`;
                else if ("endsWith" in A.validation) B = `Invalid input: must end with "${A.validation.endsWith}"`;
                else i3.assertNever(A.validation);
                else if (A.validation !== "regex") B = `Invalid ${A.validation}`;
                else B = "Invalid";
                break;
            case eQ.too_small:
                if (A.type === "array") B = `Array must contain ${A.exact?"exactly":A.inclusive?"at least":"more than"} ${A.minimum} element(s)`;
                else if (A.type === "string") B = `String must contain ${A.exact?"exactly":A.inclusive?"at least":"over"} ${A.minimum} character(s)`;
                else if (A.type === "number") B = `Number must be ${A.exact?"exactly equal to ":A.inclusive?"greater than or equal to ":"greater than "}${A.minimum}`;
                else if (A.type === "bigint") B = `Number must be ${A.exact?"exactly equal to ":A.inclusive?"greater than or equal to ":"greater than "}${A.minimum}`;
                else if (A.type === "date") B = `Date must be ${A.exact?"exactly equal to ":A.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(A.minimum))}`;
                else B = "Invalid input";
                break;
            case eQ.too_big:
                if (A.type === "array") B = `Array must contain ${A.exact?"exactly":A.inclusive?"at most":"less than"} ${A.maximum} element(s)`;
                else if (A.type === "string") B = `String must contain ${A.exact?"exactly":A.inclusive?"at most":"under"} ${A.maximum} character(s)`;
                else if (A.type === "number") B = `Number must be ${A.exact?"exactly":A.inclusive?"less than or equal to":"less than"} ${A.maximum}`;
                else if (A.type === "bigint") B = `BigInt must be ${A.exact?"exactly":A.inclusive?"less than or equal to":"less than"} ${A.maximum}`;
                else if (A.type === "date") B = `Date must be ${A.exact?"exactly":A.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(A.maximum))}`;
                else B = "Invalid input";
                break;
            case eQ.custom:
                B = "Invalid input";
                break;
            case eQ.invalid_intersection_types:
                B = "Intersection results could not be merged";
                break;
            case eQ.not_multiple_of:
                B = `Number must be a multiple of ${A.multipleOf}`;
                break;
            case eQ.not_finite:
                B = "Number must be finite";
                break;
            default:
                B = Q.defaultError, i3.assertNever(A)
        }
        return {
            message: B
        }
    },
    vg;

import {JSONSchema7} from "json-schema";
import {
  BaseType,
  Definition,
  derefType,
  getTypeByKey,
  LiteralType,
  NeverType,
  StringType,
  SubTypeFormatter,
  TypeFormatter,
  UnionType,
  uniqueArray,
} from "ts-json-schema-generator";

type DiscriminatorType = "json-schema" | "open-api";

export class UnionStringFormatter implements SubTypeFormatter {

  public constructor(
    protected childTypeFormatter: TypeFormatter,
    private discriminatorType?: DiscriminatorType
  ) {}

  public supportsType(type: BaseType): boolean {
    // 必须为联合类型
    if (!(type instanceof UnionType)) {
      return false;
    }
    const types = type.getTypes();

    // string或字面量
    if (types.some(o => {
      return !(derefType(o) instanceof StringType || derefType(o) instanceof LiteralType);
    })) {
      return false;
    }

    return !types.some(o => {
      const deref = derefType(o);
      return deref instanceof LiteralType && typeof deref.getValue() !== 'string';
    })
  }
  private getTypeDefinitions(type: UnionType) {
    return type
      .getTypes()
      .filter((item) => !(derefType(item) instanceof NeverType))
      .map((item) => this.childTypeFormatter.getDefinition(item));
  }
  private getJsonSchemaDiscriminatorDefinition(type: UnionType): Definition {
    const definitions = this.getTypeDefinitions(type);
    const discriminator = type.getDiscriminator();
    if (!discriminator) throw new Error("discriminator is undefined");
    const kindTypes = type
      .getTypes()
      .filter((item) => !(derefType(item) instanceof NeverType))
      .map((item) => getTypeByKey(item, new LiteralType(discriminator)));

    const undefinedIndex = kindTypes.findIndex((item) => item === undefined);

    if (undefinedIndex != -1) {
      throw new Error(
        `Cannot find discriminator keyword "${discriminator}" in type ${JSON.stringify(
          type.getTypes()[undefinedIndex]
        )}.`
      );
    }

    const kindDefinitions = kindTypes.map((item) => this.childTypeFormatter.getDefinition(item as BaseType));

    const allOf = [];

    for (let i = 0; i < definitions.length; i++) {
      allOf.push({
        if: {
          properties: { [discriminator]: kindDefinitions[i] },
        },
        then: definitions[i],
      });
    }

    const kindValues = kindDefinitions
      .flatMap((item) => item.const ?? item.enum)
      .filter((item): item is string | number | boolean | null => item !== undefined);

    const duplicates = kindValues.filter((item, index) => kindValues.indexOf(item) !== index);
    if (duplicates.length > 0) {
      throw new Error(
        `Duplicate discriminator values: ${duplicates.join(", ")} in type ${JSON.stringify(type.getName())}.`
      );
    }

    const properties = {
      [discriminator]: {
        enum: kindValues,
      },
    };

    return { type: "object", properties, required: [discriminator], allOf };
  }
  private getOpenApiDiscriminatorDefinition(type: UnionType): Definition {
    const oneOf = this.getTypeDefinitions(type);
    const discriminator = type.getDiscriminator();
    if (!discriminator) throw new Error("discriminator is undefined");
    return {
      type: "object",
      discriminator: { propertyName: discriminator },
      required: [discriminator],
      oneOf,
    } as JSONSchema7;
  }
  public getDefinition(type: UnionType): Definition {
    const discriminator = type.getDiscriminator();
    if (discriminator !== undefined) {
      if (this.discriminatorType === "open-api") return this.getOpenApiDiscriminatorDefinition(type);
      return this.getJsonSchemaDiscriminatorDefinition(type);
    }

    const definitions = this.getTypeDefinitions(type);

    let stringType = true;
    let oneNotEnum = false;
    for (const def of definitions) {
      if (def.type !== "string") {
        stringType = false;
        break;
      }
      if (def.enum === undefined) {
        oneNotEnum = true;
      }
    }
    if (stringType && oneNotEnum) {
      const values = [];
      let anyString = false;
      for (const def of definitions) {
        if (def.enum) {
          values.push(...def.enum);
        } else if (def.const) {
          values.push(def.const);
        } else {
          anyString = true;
        }
      }
      if (anyString) {
        return {
          anyOf: [
            {
              type: "string",
              enum: values,
            },
            {
              type: "string"
            }
          ]
        }
      }
      return {
        type: "string",
        enum: values,
      };
    }

    const flattenedDefinitions: JSONSchema7[] = [];

    // Flatten anyOf inside anyOf unless the anyOf has an annotation
    for (const def of definitions) {
      const keys = Object.keys(def);

      if (keys.length === 1 && keys[0] === "anyOf") {
        flattenedDefinitions.push(...(def.anyOf as any));
      } else {
        flattenedDefinitions.push(def);
      }
    }

    return flattenedDefinitions.length > 1
      ? {
        anyOf: flattenedDefinitions,
      }
      : flattenedDefinitions[0];
  }
  public getChildren(type: UnionType): BaseType[] {
    return uniqueArray(
      type
        .getTypes()
        .reduce((result: BaseType[], item) => [...result, ...this.childTypeFormatter.getChildren(item)], [])
    );
  }
}

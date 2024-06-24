import {
  BaseType,
  Definition,
  LiteralType,
  SubTypeFormatter,
} from "ts-json-schema-generator";


export class CssPlaceHolderFormatter implements SubTypeFormatter {

  public constructor(private $ref: string) {}

  public supportsType(type: BaseType): boolean {
    return type instanceof LiteralType && type.getValue() === '<css-properties>';
  }

  public getDefinition(): Definition {
    return {
      $ref: this.$ref,
    }
  }
  public getChildren(): BaseType[] {
    return []
  }
}

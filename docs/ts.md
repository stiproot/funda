# TypeScript

## High Level Overview

Think of TypeScript not just as "JavaScript with types," but as a Type-Level Programming Language.
You have a runtime language (JS) and a compile-time logic engine (TS) running in parallel.

Here is a comprehensive outline of the core concepts, categorized by how they function within the system.

1. The Building Blocks (Basic Types)
These are the primitive labels you attach to data.

Primitives: string, number, boolean, symbol, bigint, null, undefined.

Top Types: any (disables checking) and unknown (the type-safe counterpart).

Bottom Types: never (represents values that should never exist, like a function that always throws).

Void: The absence of a return value.

2. Structural Typing & Objects
TypeScript is structurally typed (duck typing)—if it looks like a duck and quacks like a duck, it’s a duck.

Interfaces vs. Type Aliases: The two ways to define object shapes.

Index Signatures: Defining objects with unknown keys: {[key: string]: number}.

Excess Property Checking: Why TS complains when you pass "extra" properties to an object literal.

Readonly & Optional Properties: Using readonly and ? modifiers.

3. Generics (The "Functions" of Types)
Generics allow you to create reusable components that work over a variety of types rather than a single one.

Generic Constraints: Using extends to limit what a generic can be (e.g., <T extends string>).

Default Generics: Providing a fallback type: <T = string>.

Generic Inference: How TS "guesses" the type based on the arguments you pass.

4. Union & Intersection Types (Set Theory)
This is where TypeScript's foundation in Set Theory shines.

Union Types (|): "Value is A OR B."

Intersection Types (&): "Value is A AND B."

Discriminated Unions: Using a common literal property (like type: 'success' | 'error') to safely narrow a union.

5. Type Narrowing & Control Flow
How the compiler tracks the "evolution" of a variable's type.

Type Guards: Functions returning val is T.

Assertion Functions: Functions using asserts val is T.

Truthiness & Equality Narrowing: How if (val) or if (val === 'admin') changes the type.

The in Operator & instanceof: Native JS checks that TS understands.

6. Advanced Type Manipulation (The "Logic" Engine)
This is the "Pro" level where you write code that generates types.

Keyof Operator: Taking an object and getting a union of its keys.

Typeof Operator: Taking a runtime constant and extracting its TS type.

Indexed Access Types: Looking up a specific property type: User['id'].

Mapped Types: Transforming one object type into another (e.g., making all properties optional).

Conditional Types: "If-then" logic for types: T extends U ? X : Y.

Template Literal Types: Manipulating strings at the type level: type Getter<T> = `get${Capitalize<string & T>}` .

7. Utility Types (The Built-ins)
Standard tools provided by TypeScript to handle common transformations.

Partial<T> / Required<T>: Toggle optionality.

Pick<T, K> / Omit<T, K>: Select or remove specific keys.

Record<K, T>: Creating a map/dictionary.

ReturnType<T> / Parameters<T>: Extracting info from function types.

8. Classes & Decorators
Member Visibility: public, private, protected.

Abstract Classes: Templates for other classes.

Decorators: Metadata and behavior modification (common in Angular/NestJS).

Which area should we tackle next?
Since you're interested in the "deep" logic, Conditional Types are usually the next logical step after understanding Generics and Mapped Types. They allow you to write "logic gates" for your types.

Would you like me to explain how Conditional Types work using a "Real-world vs. Type-world" analogy?

---

## CFA (Control Flow Analysis)

---

Type Guard

unknown vs any

never - represents a state that should not exist

Exhaustive Checking

    - example: by assigning "default" value of a switch statement to type never, an "Exhaustive Check" is created.

Discriminated Union

Covariance - return type
    - if you depend on a parent type (returned from a function), it is safe to return a child of that type.

Contravariance - parameter type
    - if a function knows how to handle a more general, then passing it a more specialized type is safe.

Mapped Type s

```ts
type Getter<T> {

    [K in keyof T as `get${Capitalize<string & K>(key}`
}
```

TypeScript looks at the keys of an object. In JS keys can be string, int or a symbol.
If you try to use a template literal type

Index Signatures

Symbols - in CS a symbol is a primitive data type that represents unique immutable identifer.

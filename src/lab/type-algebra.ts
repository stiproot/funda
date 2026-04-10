type User = {};
type HasLength =  { length: number };
type HasUid = { uuid: string };

//
//
//

type Optional<K, V> = { [K in keyof V]?: V[K] };

type IsString<T> = T extends string ? true : false;

type IsTypeThenType<T, TTarget, TTrue, TFalse> = T extends TTarget ? TTrue : TFalse;

type Flatten<T> = T extends any[] ? T[number] : T;

type EnsureSingle<T> = T extends (infer U)[] ? U : T;

type GetFirstArg<T> = T extends (first: infer A, ...args: any[]) => any ? A : never;

type DeepFlatten<T> = T extends any[] ? DeepFlatten<T[number]> : T;
type Triple = DeepFlatten<User[][][]>; // Result: User

type HeadAndTail<T> = T extends (first: infer P, ...args: any[]) => infer R
  ? { payload: P, result: R }
  : never;

//
//
//

function getNames<T extends string | string[]>(
  input: T
): T extends string[] ? string[] : string {
  // Runtime logic...
  return (Array.isArray(input) ? input.map(i => "Name") : "Name") as any;
}

const one = getNames("id_1");   // Type is 'string'
const many = getNames(["id_1"]); // Type is 'string[]'


//
//
//

type Unwrap<T> = T extends null | undefined ?
  ? never
  : T extends { data: infer U }
    ? U
    : T extends (infer U)[]
      ? U
      : T;


function assertIsDefined<T>(val: T): asserts T is 





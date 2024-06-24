export type RemovePropertiesOfType<T, U> = {
  [K in keyof T as K extends keyof U ? (T[K] extends U[K] ? never : K) : K]: T[K];
};

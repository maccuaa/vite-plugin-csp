export abstract class CspFile {
  abstract read: () => Promise<string>;
  abstract write: (contents: string) => Promise<unknown>;
}

export type CspFileContructor = new (path: string) => CspFile;

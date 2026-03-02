// Auto-generated stub backend - this app uses localStorage for all persistence
import type { ActorConfig } from "@dfinity/agent";
import type { Identity } from "@dfinity/agent";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface backendInterface {}

export interface CreateActorOptions {
  agentOptions?: { identity?: Identity | Promise<Identity> };
  actorOptions?: ActorConfig;
}

export class ExternalBlob {
  private _bytes: Uint8Array<ArrayBuffer>;
  onProgress?: (progress: number) => void;

  constructor(bytes: Uint8Array<ArrayBuffer>) {
    this._bytes = bytes;
  }

  async getBytes(): Promise<Uint8Array<ArrayBuffer>> {
    return this._bytes;
  }

  static fromURL(url: string): ExternalBlob {
    return new ExternalBlob(new TextEncoder().encode(url) as Uint8Array<ArrayBuffer>);
  }

  toURL(): string {
    const blob = new Blob([this._bytes.buffer as ArrayBuffer]);
    return URL.createObjectURL(blob);
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function createActor(_canisterId: string, ..._args: any[]): Promise<backendInterface> {
  return {} as backendInterface;
}

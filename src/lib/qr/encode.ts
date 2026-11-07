import { encode as uqrEncode } from "uqr";
import type { Ecc } from "./types";

export class CapacityError extends Error {
  constructor(message: string = "Content is too long to fit into a single QR code. Try shortening the text or reducing damage resistance.") {
    super(message);
    this.name = "CapacityError";
  }
}

export interface EncodeResult {
  matrix: boolean[][];
  version: number;
  size: number;
}

export function encodeQr(text: string, ecc: Ecc = "M"): EncodeResult {
  if (!text) {
    throw new Error("Cannot encode empty text into a QR code.");
  }

  try {
    const res = uqrEncode(text, {
      ecc,
      border: 0,
      boostEcc: false,
    });

    return {
      matrix: res.data,
      version: res.version,
      size: res.size,
    };
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : String(err);
    if (errMsg.toLowerCase().includes("overflow") || errMsg.toLowerCase().includes("too large") || errMsg.toLowerCase().includes("capacity")) {
      throw new CapacityError();
    }
    throw new CapacityError(`Unable to encode QR code: ${errMsg}`);
  }
}

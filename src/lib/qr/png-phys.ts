/**
 * Injects a standard PNG `pHYs` (physical pixel dimensions) chunk into a PNG blob.
 * This ensures that printing software, Photoshop, Canva, Microsoft Word, etc.,
 * detect the intended print resolution (e.g., 300 DPI or 600 DPI) and print at the
 * exact physical dimensions in cm or inches.
 */

// Standard CRC32 table
let crcTable: Uint32Array | null = null;
function getCrcTable(): Uint32Array {
  if (crcTable) return crcTable;
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      if (c & 1) {
        c = 0xedb88320 ^ (c >>> 1);
      } else {
        c = c >>> 1;
      }
    }
    table[n] = c;
  }
  crcTable = table;
  return table;
}

function calculateCrc32(buf: Uint8Array, offset: number, length: number): number {
  const table = getCrcTable();
  let crc = 0xffffffff;
  for (let i = offset; i < offset + length; i++) {
    crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

/**
 * Inserts or updates the pHYs chunk in a PNG byte buffer.
 * @param pngBuffer Original PNG Uint8Array
 * @param dpi Desired DPI (typically 300 or 600)
 * @returns Modified PNG Uint8Array with pHYs chunk
 */
export function injectPngDpi(pngBuffer: Uint8Array, dpi: number): Uint8Array {
  // Check PNG signature: 89 50 4E 47 0D 0A 1A 0A
  if (
    pngBuffer.length < 33 ||
    pngBuffer[0] !== 0x89 ||
    pngBuffer[1] !== 0x50 ||
    pngBuffer[2] !== 0x4e ||
    pngBuffer[3] !== 0x47
  ) {
    throw new Error("Invalid PNG format: missing PNG signature.");
  }

  // Pixels per meter: 1 inch = 0.0254 meters
  const ppm = Math.round(dpi / 0.0254);

  // Build the pHYs chunk:
  // 4 bytes: length (9)
  // 4 bytes: "pHYs" (0x70, 0x48, 0x59, 0x73)
  // 4 bytes: X pixels per meter (uint32 big-endian)
  // 4 bytes: Y pixels per meter (uint32 big-endian)
  // 1 byte:  unit specifier (1 = meter)
  // 4 bytes: CRC32
  const chunkLength = 9;
  const totalChunkSize = 4 + 4 + chunkLength + 4; // 21 bytes
  const physChunk = new Uint8Array(totalChunkSize);
  const view = new DataView(physChunk.buffer);

  // Length = 9
  view.setUint32(0, chunkLength, false);

  // Type = "pHYs"
  physChunk[4] = 0x70;
  physChunk[5] = 0x48;
  physChunk[6] = 0x59;
  physChunk[7] = 0x73;

  // Data: ppmX, ppmY, unit (meter = 1)
  view.setUint32(8, ppm, false);
  view.setUint32(12, ppm, false);
  physChunk[16] = 1;

  // CRC32 calculated over Type + Data (bytes 4..16, length 13)
  const crc = calculateCrc32(physChunk, 4, 13);
  view.setUint32(17, crc, false);

  // Locate insertion point: right after IHDR chunk
  // IHDR starts at byte 8.
  const ihdrLen = new DataView(pngBuffer.buffer, pngBuffer.byteOffset).getUint32(8, false);
  const ihdrTotalLen = 4 + 4 + ihdrLen + 4; // usually 25 bytes
  const insertPos = 8 + ihdrTotalLen; // usually 33

  // Check if an existing pHYs chunk exists after IHDR
  let existingPhysStart = -1;
  let existingPhysEnd = -1;

  let pos = insertPos;
  while (pos + 8 < pngBuffer.length) {
    const len = new DataView(pngBuffer.buffer, pngBuffer.byteOffset).getUint32(pos, false);
    const type = String.fromCharCode(
      pngBuffer[pos + 4],
      pngBuffer[pos + 5],
      pngBuffer[pos + 6],
      pngBuffer[pos + 7]
    );

    if (type === "pHYs") {
      existingPhysStart = pos;
      existingPhysEnd = pos + 4 + 4 + len + 4;
      break;
    }
    if (type === "IDAT" || type === "IEND") {
      // pHYs must appear before IDAT
      break;
    }
    pos += 4 + 4 + len + 4;
  }

  if (existingPhysStart !== -1) {
    // Replace existing pHYs chunk
    const newBuf = new Uint8Array(
      pngBuffer.length - (existingPhysEnd - existingPhysStart) + totalChunkSize
    );
    newBuf.set(pngBuffer.subarray(0, existingPhysStart), 0);
    newBuf.set(physChunk, existingPhysStart);
    newBuf.set(
      pngBuffer.subarray(existingPhysEnd),
      existingPhysStart + totalChunkSize
    );
    return newBuf;
  }

  // Insert immediately after IHDR
  const newBuf = new Uint8Array(pngBuffer.length + totalChunkSize);
  newBuf.set(pngBuffer.subarray(0, insertPos), 0);
  newBuf.set(physChunk, insertPos);
  newBuf.set(pngBuffer.subarray(insertPos), insertPos + totalChunkSize);
  return newBuf;
}

export async function addDpiToBlob(blob: Blob, dpi: number): Promise<Blob> {
  const arrayBuffer = await blob.arrayBuffer();
  const modified = injectPngDpi(new Uint8Array(arrayBuffer), dpi);
  return new Blob([modified.buffer as ArrayBuffer], { type: "image/png" });
}

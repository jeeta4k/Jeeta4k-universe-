const SEARCH_KEY = (process.env.NEXT_PUBLIC_SEARCH_SECRET || 'jeeta4k-search-secret-key-32-bytes!').padEnd(32, '0').slice(0, 32);
const encoder = new TextEncoder();
const decoder = new TextDecoder();

function base64Encode(bytes: Uint8Array) {
  if (typeof window !== 'undefined' && window.btoa) {
    let str = '';
    for (const byte of bytes) str += String.fromCharCode(byte);
    return window.btoa(str);
  }
  return Buffer.from(bytes).toString('base64');
}

function base64Decode(encoded: string) {
  if (typeof window !== 'undefined' && window.atob) {
    const binary = window.atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return Buffer.from(encoded, 'base64');
}

async function getSearchKey() {
  const keyMaterial = encoder.encode(SEARCH_KEY);
  return crypto.subtle.importKey('raw', keyMaterial, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

export async function encryptSearchQuery(query: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await getSearchKey();
  const cipher = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoder.encode(query),
  );

  return `${base64Encode(iv)}:${base64Encode(new Uint8Array(cipher))}`;
}

export async function decryptSearchQuery(payload: string) {
  const [encodedIv, encodedCipher] = payload.split(':');
  if (!encodedIv || !encodedCipher) {
    throw new Error('Invalid search payload');
  }

  const iv = base64Decode(encodedIv);
  const cipher = base64Decode(encodedCipher);
  const key = await getSearchKey();
  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: iv },
    key,
    cipher,
  );

  return decoder.decode(new Uint8Array(decrypted));
}

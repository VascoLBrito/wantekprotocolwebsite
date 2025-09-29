// utils/auth.ts
export async function sign(value: string, secret: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(value)
  );
  const hash = Buffer.from(signature).toString("hex");

  return `${value}.${hash}`;
}

export async function verify(signedValue: string, secret: string) {
  const [value, hash] = signedValue.split(".");
  const expected = await sign(value, secret);
  return expected === signedValue ? value : null;
}

const SALT = 'rabbits.pin.v1:'

export function hashPin(pin) {
  const s = SALT + pin
  let h = 2166136261 >>> 0
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619) >>> 0
  }
  return 'p' + h.toString(36)
}

export const verifyPin = (pin, hash) => !!hash && hashPin(pin) === hash
export const isValidPin = (pin) => /^\d{4}$/.test(pin)

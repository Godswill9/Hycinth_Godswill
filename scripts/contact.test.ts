// Run: node --experimental-strip-types scripts/contact.test.ts
import assert from 'node:assert/strict'
import { validate } from '../api/contact.ts'

const good = { name: 'Ada', email: 'ada@example.com', message: 'Hello there, a role for you.' }
assert.equal(validate(good).ok, true)
assert.equal(validate(null).ok, false)
assert.equal(validate({ ...good, email: 'nope' }).ok, false)
assert.equal(validate({ ...good, name: 'Ada\r\nBcc: x@y.z' }).ok, false)
assert.equal(validate({ ...good, message: 'short' }).ok, false)
assert.equal(validate({ ...good, message: 'x'.repeat(5001) }).ok, false)
const spam = validate({ ...good, company: 'ACME' })
assert.ok(!spam.ok && spam.spam)
console.log('contact validation: all checks passed')

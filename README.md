# api-error-taxonomy-doctor

A zero-dependency CLI that audits API error taxonomy documentation so client developers get stable, actionable, safe errors instead of vague failure strings.

It checks stable machine-readable codes, HTTP status mapping, consistent response schema, human-safe messages, retryability, rate-limit headers, validation details, auth/authz differences, request IDs, security redaction, examples, versioning, SDK handling, and ownership.

## Quick start

```bash
npx api-error-taxonomy-doctor docs/errors.md
```

## Checks

- taxonomy scope and developer audience
- stable canonical machine-readable error codes
- HTTP status mapping: 400, 401, 403, 404, 409, 422, 429, 500, 503
- consistent response schema: code, message, detail, status, type, title, request_id
- human-safe messages vs developer detail
- retryable/non-retryable behavior and Retry-After/backoff
- rate-limit errors and quota headers
- validation field/path/constraint details
- authentication vs authorization errors
- request/correlation/trace IDs
- redaction of stack traces, secrets, tokens, PII, internals
- JSON/HTTP examples
- versioning and compatibility rules
- SDK typed errors and client handling
- owners and review cadence

## CI

```bash
api-error-taxonomy-doctor docs/errors.md --min-score 85
```

## License

MIT

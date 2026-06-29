# API Error Taxonomy

## Scope
This error taxonomy covers all public API endpoints and SDK clients. It is written for external developers, internal service owners, and support teams.

## Stable Error Codes and HTTP Mapping
Machine-readable canonical error code enum values are stable and never reused:

- `INVALID_REQUEST` maps to HTTP status code 400.
- `UNAUTHORIZED` maps to 401 authentication errors.
- `FORBIDDEN` maps to 403 authorization, permission, and OAuth scope errors.
- `NOT_FOUND` maps to 404.
- `CONFLICT` maps to 409.
- `VALIDATION_FAILED` maps to 422.
- `RATE_LIMITED` maps to 429 with `Retry-After` and `X-RateLimit-Reset` quota headers.
- `TEMPORARY_UNAVAILABLE` maps to 503 and is retryable.

## Response Schema
Every error response body uses the same schema fields: `code`, `message`, `detail`, `status`, `type`, `title`, `request_id`, `correlation_id`, and optional `field_errors`.

Human-safe `message` text is localized and safe for display. Developer `detail` can explain next steps but must not expose stack trace, internal hostnames, secret tokens, passwords, PII, or database exception text.

## Retryability and Validation
Each error documents retryable or non-retryable behavior. Retryable errors include `TEMPORARY_UNAVAILABLE` and `RATE_LIMITED`; clients should use exponential backoff and honor `Retry-After`. Validation errors include field path, parameter name, constraint, and violation details.

## Examples

```http
HTTP/1.1 422 Unprocessable Entity
X-Request-Id: req_123
Content-Type: application/json

{
  "code": "VALIDATION_FAILED",
  "message": "Some fields need attention.",
  "detail": "The email parameter must be a valid email address.",
  "status": 422,
  "type": "https://docs.example/errors/VALIDATION_FAILED",
  "title": "Validation failed",
  "request_id": "req_123",
  "correlation_id": "corr_789",
  "field_errors": [{ "path": "customer.email", "parameter": "email", "constraint": "email" }]
}
```

## Compatibility, SDKs, and Ownership
Adding a new code is backward compatible. Renaming or removing a code is a breaking change and requires deprecation. SDK clients expose typed error exceptions and helper methods so users can switch/catch on `error.code`.

Owner: API Platform. New error codes require owner approval and quarterly governance review.

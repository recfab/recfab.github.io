---
date: 2023-07-28
---
# JSON Web Tokens (JWT)

## Structure

### Header

- `alg` = algorithm use
  - uses an agreed upon subset of crypto algorithms
- `kid` = key identifier i.e. which key to use from the JWKS
- `typ` = type, usually "JWT"

### Standard Claims

- `iss` = Issuer
- `aud` = Audience, e.g. the consuming site
- `iat` = "Issued at", in Unix Epoch Time
- `exp` = "Expired at", in Unix Epoch Time
- `sub` = Subject, e.g. the ID of the current user
- additional app-defined claims

## References

- [jwt.io](https://jwt.io)
- [JSON Web Token Claims](https://auth0.com/docs/secure/tokens/json-web-tokens/json-web-token-claims) in the `auth0` docs
- [List of registered claims](https://www.iana.org/assignments/jwt/jwt.xhtml#claims) on _iana.org_

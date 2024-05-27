
# Simple Storage Service (S3)

## Global Service Cache

- AWS will lock the name of the bucket for up to an hour after deletion.
- This prevents you from recreating a bucket with the same name, but in a different region during this escrow period.
- Recreating the bucket in the same region as before does not have this limitation.

## Pre-signed URLs

- buckets are private by default
- pre-signed URLs are associated with an action
- can share and anyone who has the URL can perform that action
- must be created by someone who has correct access to perform that action

| when created by                | is valid for |
| ------------------------------ | ------------ |
| IAM Instance profile           | 6 hours      |
| STS (e.g. root user, IAM User) | 36 hours     |
| IAM User                       | 7 days       |

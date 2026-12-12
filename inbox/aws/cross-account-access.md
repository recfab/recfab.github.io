# AWS Cross Account Access

- when both accounts are under the same root, then Organization Service Control Policies may affect permissions
- IAM Docs = https://docs.aws.amazon.com/iam
- Organization Docs = https://docs.aws.amazon.com/organizations
- Terms
	- Trusted account
	- Trusting account
- in Trusting Account, create a new role and select "Another AWS Account" and enter ID of Trusted Account
- Can control perms using tags
- create policy in Trusting Account with STS Assume Role with Trusting Account ID and the role from Trusting Account

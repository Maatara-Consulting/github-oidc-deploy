# AWS OIDC setup (sketch)

1. Create an IAM OIDC identity provider for `https://token.actions.githubusercontent.com`.
2. Create role `GitHubDeploy` with trust policy conditioned on:
   - `token.actions.githubusercontent.com:aud` = `sts.amazonaws.com`
   - `token.actions.githubusercontent.com:sub` = `repo:YOUR_ORG/YOUR_REPO:ref:refs/heads/main`
3. Attach least-privilege deploy policy (example: S3 sync + CloudFront invalidate).
4. In GitHub, set variables:
   - `AWS_ROLE_ARN`
   - `AWS_REGION`
5. **Do not** store `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY`.

Replace account IDs and repo names before use.

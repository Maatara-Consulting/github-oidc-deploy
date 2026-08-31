# GitHub OIDC Deploy

Federated deploy from GitHub Actions to AWS and Azure: the pipeline assumes a cloud role through OIDC. No long-lived cloud access keys are stored in GitHub secrets.

Corporate incidents still start with static keys in CI that never rotate. This repository is the identity pattern used for production deploys: trust GitHub’s OIDC issuer, bind the subject to a repository and ref, attach least privilege, and keep apply behind environment protection.

## Context

| | |
|---|---|
| **Environment** | GitHub Actions → AWS IAM / Azure federated identity |
| **Risk** | Static cloud keys in secrets; indefinite credential lifetime |
| **Control** | OIDC trust, short-lived tokens, per-environment roles |

## Scale in the enterprise

Environment protection rules, approval gates, separate roles per environment, and Terraform apply use this same trust. IAM and federated-credential steps are in `docs/`.

## Run

```bash
# Workflows
#   .github/workflows/deploy-aws-oidc.yml
#   .github/workflows/deploy-azure-oidc.yml
# Docs
#   docs/aws-oidc-setup.md
#   docs/azure-oidc-setup.md

node scripts/dry-run-deploy.mjs
```

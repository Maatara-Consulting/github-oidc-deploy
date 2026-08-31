# Azure OIDC setup (sketch)

1. Register an App Registration / user-assigned managed identity for deploy.
2. Add a federated credential:
   - Issuer: `https://token.actions.githubusercontent.com`
   - Subject: `repo:YOUR_ORG/YOUR_REPO:ref:refs/heads/main`
   - Audience: `api://AzureADTokenExchange`
3. Grant the identity rights on the target resource group (e.g. Website Contributor).
4. In GitHub, set secrets/vars:
   - `AZURE_CLIENT_ID`
   - `AZURE_TENANT_ID`
   - `AZURE_SUBSCRIPTION_ID`
5. **Do not** store a client secret for CI if federated credentials are in use.

#!/usr/bin/env node
const target = process.argv[2] || 'aws'
const plan = {
  target,
  usesLongLivedKeys: false,
  auth: target === 'azure' ? 'azure-federated-credential' : 'aws-iam-oidc-role',
  steps: [
    'Request GitHub OIDC token',
    'Exchange for cloud short-lived credentials',
    'Run deploy with least privilege',
    'Credentials expire automatically',
  ],
}
console.log(JSON.stringify(plan, null, 2))

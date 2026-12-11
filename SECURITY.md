# Security and backup policy

## Repository architecture

The intended hybrid setup is:
- a private source repository for development history and non-public project material;
- a separate public deployment repository containing only the files required by the browser;
- an automated deployment from the private source to the public deployment repository.

Do not change repository visibility or the active GitHub Pages source until the replacement deployment has been tested and the live domain has been verified.

## Secrets

- Never commit service-role keys, database passwords, access tokens, private keys, certificates, or production credentials.
- Browser-side configuration may contain a Supabase publishable key. This key is not a substitute for database security: enable and verify Row Level Security (RLS), least-privilege grants, and authorization checks for every exposed RPC.
- Store deployment credentials in GitHub Actions secrets or a narrowly scoped GitHub App/token. Never place them in source files.
- If a real secret is ever committed, remove it from active use and rotate/revoke it. Deleting the file in a later commit does not erase it from Git history.

## Backups before migration

Before moving repositories:
1. Create and verify a full Git mirror/clone backup, including branches and tags.
2. Export Supabase schema and data separately using the database's supported backup/export process.
3. Store backups outside the GitHub repository and restrict access.
4. Record the current production domain, Pages configuration, DNS settings, and deployment commit.
5. Test restoration and deployment before changing the production source.

## GitHub Actions

- Give workflows only the permissions they require.
- Prefer read-only GITHUB_TOKEN permissions by default.
- Keep deployment write credentials scoped to the deployment repository only.
- Pin third-party Actions to reviewed commit SHAs where practical.
- Protect the production branch and require review for workflow changes.

## Important limitation

HTML, CSS, JavaScript, images, and other assets delivered to visitors are public by nature and can be inspected or copied. A private source repository protects the development repository and its history; it cannot hide browser-delivered code or public game assets.
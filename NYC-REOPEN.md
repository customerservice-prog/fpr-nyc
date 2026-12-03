# Restoring the NYC app

The Riverdale holding page runs on the nyc-coming-soon-static branch. All original database volumes and service variables remain in FPR NYC. No automatic reopening is scheduled.

1. In production redeploy both Postgres services on their original attached volumes. Verify records and backups before running migrations.
2. Restore the fpr-nyc settings below and the production-nyc-live source together. Previous release c1f3b8aefd2f024d864f91ff75346f7363c019bb. Clear the custom opening/Dockerfile path. Restrict changes to production.
3. Keep the reservation pause until approved. Check admin, all domains, and payment callback reconciliation before opening.
4. Only restart staging and previews if needed. Start their databases first and restore the watch paths below (empty means no filter).

```json
{
  "productionBuild": {
    "builder": "RAILPACK",
    "watchPatterns": [
      "app/**",
      "components/**",
      "lib/**",
      "prisma/**",
      "public/**",
      "scripts/**",
      "tests/**",
      "package.json",
      "package-lock.json",
      "Dockerfile",
      "railway.toml",
      "next.config.js",
      ".env.example"
    ],
    "buildEnvironment": "V3"
  },
  "productionDeploy": {
    "preDeployCommand": [
      "node scripts/nyc-predeploy.mjs"
    ],
    "healthcheckPath": "/health",
    "healthcheckTimeout": 60,
    "restartPolicyMaxRetries": 3,
    "sleepApplication": true,
    "useLegacyStacker": false,
    "ipv6EgressEnabled": false,
    "runtime": "V2",
    "multiRegionConfig": {
      "us-west2": {
        "numReplicas": 1
      }
    }
  },
  "productionPreview": [
    "__manual_preview_only__"
  ],
  "stagingPreview": [
    "**"
  ],
  "stagingApp": [
    "app/**",
    "components/**",
    "lib/**",
    "prisma/**",
    "public/**",
    "scripts/**",
    "tests/**",
    "package.json",
    "package-lock.json",
    "Dockerfile",
    "railway.toml",
    "next.config.js",
    ".env.example"
  ]
}
```
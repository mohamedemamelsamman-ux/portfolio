/**
 * Hashed Admin Credentials Loader (SHA-256 + Salt)
 * Synchronized with data/auth.json when saved from the Admin Dashboard.
 * Default credentials (never stored in plain text):
 *   Username: admin
 *   Password: admin123
 */
window.DEFAULT_ADMIN_AUTH = {
  "algorithm": "SHA-256",
  "salt": "ME_PORTFOLIO_SALT_2026",
  "usernameHash": "8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918",
  "passwordHash": "815de5d09f96a3ea4c7bef7d59bcc1e9271456b70b9f767267b7225ee72bca17",
  "updatedAt": "2026-11-30"
};

# Security Specification — Speed Açaí Firestore Rules

## 1. Data Invariants
1. **Verified Identity**: All read and write operations require `request.auth != null` and `request.auth.token.email_verified == true`.
2. **Profile PII Isolation (`/users/{userId}`)**: A user profile contains PII (`email`, `displayName`) and is strictly readable and writable only by the profile owner (`request.auth.uid == userId`) or a verified administrator.
3. **No Self-Assigned Privilege Escalation**: On `/users/{userId}` creation, `role` MUST equal `'customer'`. Users cannot change their own `role` during updates.
4. **Quote Ownership (`/quotes/{quoteId}`)**: Every quote document MUST have `userId == request.auth.uid` and `id == quoteId` on creation, and `userId`, `id`, and `createdAt` remain immutable on update.
5. **Terminal State Locking**: Once a quote reaches `status == 'atendida'`, non-admin users cannot update it further.
6. **Temporal Integrity & Strict Schema**: All `createdAt` and `updatedAt` timestamps MUST equal `request.time`. No unapproved shadow fields are permitted (`keys().hasAll(...)` + `keys().hasOnly(...)` on create; `affectedKeys().hasOnly(...)` on update).
7. **Admin Lookup Protection**: `/admins/{adminId}` is never writable by non-admin clients.
8. **SiteMedia Slot & Admin Enforcement (`/siteMedia/{slotId}`)**: Public `get` is strictly constrained to the 21 known showcase slot IDs (`hero_unidade`, `historia_posto_mata`, `insta_1..4`, `loja_self_service`, `loja_self_service_2`, `loja_teixeira`, `loja_teixeira_2`, `loja_turmalina`, `loja_turmalina_2`, `fabrica_propria`, `fabrica_2`, `fabrica_3`, `extra_1..6`), collection `list` is disabled (`false`), `imageUrl` is capped at 350,000 characters, `posX`/`posY` are integers bounded `0..100`, `updatedBy == request.auth.uid`, and all writes require verified admin status.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Write**: Create `/quotes/q1` with `request.auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Spoofing**: Read/write `/quotes/q1` with `email == 'pedrolucasterminal@gmail.com'` and `email_verified == false` -> `PERMISSION_DENIED`.
3. **Cross-User PII Read**: Authenticated user A attempts `get` on `/users/userB` -> `PERMISSION_DENIED`.
4. **Self-Assigned Admin Role**: Authenticated user A creates `/users/userA` with `role: 'admin'` -> `PERMISSION_DENIED`.
5. **Role Escalation Update**: Authenticated user A updates `/users/userA` changing `role` to `'admin'` -> `PERMISSION_DENIED`.
6. **Shadow Field Injection**: Authenticated user A creates `/quotes/q1` with an extra field `isVerified: true` -> `PERMISSION_DENIED`.
7. **Identity Spoofing on Quote**: Authenticated user A creates `/quotes/q1` with `userId: 'userB'` -> `PERMISSION_DENIED`.
8. **Invalid ID Poisoning**: Authenticated user A creates `/quotes/bad$id!with/symbols` -> `PERMISSION_DENIED`.
9. **String Size Overflow (DoW)**: Authenticated user A creates `/quotes/q1` with `notes` > 600 chars or `title` > 140 chars, or uploads `/siteMedia/insta_1` with `imageUrl` > 350,000 chars -> `PERMISSION_DENIED`.
10. **Client Timestamp Forgery**: Authenticated user A creates `/quotes/q1` with `createdAt` != `request.time` -> `PERMISSION_DENIED`.
11. **Terminal State Bypass**: Non-admin user updates `/quotes/q1` after `status == 'atendida'` -> `PERMISSION_DENIED`.
12. **Blanket List Query Scraping & Non-Admin Media Tampering**: Authenticated non-admin user queries `/quotes` without filtering `userId == request.auth.uid` OR attempts to write/delete `/siteMedia/insta_1` -> `PERMISSION_DENIED`.

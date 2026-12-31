# Project Architecture

- Website uploads use `src/lib/uploadFile.ts` and the authenticated `afucloud-upload` Edge Function; all Afucloud credentials stay server-side so every admin upload uses Afucloud without exposing credentials.
- The one-time `afucloud-migrate` Edge Function verifies its migration credential, copies existing uploads, and updates content links through an atomic database operation only after destination verification; original files remain intact for recovery.

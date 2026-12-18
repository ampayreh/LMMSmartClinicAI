# Architecture rules
- Chat uses the configured VITE_CHAT_API_URL (with the clinic Lambda URL as its default), never Supabase or local answers, to keep one transport and predictable failures.
- Chat session identity is tab-scoped in sessionStorage with a module-memory fallback when storage is unavailable, to retain continuity without cross-tab sharing.
- Converted uploaded photos use CDN asset pointers, to keep binary media out of source control.
- Shared clinic contact, hours, and payment facts live in clinicInfo and feed contact displays, to keep tested facts consistent.
- Website brand styles remain inside .lmm-site, with the chat in a separate legacy-font scope, to preserve the protected assistant.
- The nine-service catalogue lives in lmmServices and website language uses a separate preference cookie, to keep pages consistent without changing chat state.

# Mofang Workbench

A Chinese outdoor-activities app: find local outdoor partners for hiking, trekking, camping, cycling, fishing and more, with activity posting, sign-ups, carpooling, instant chat, routes and discovery guides. Web version first; the native iOS plan is saved and deferred; a backend API is reserved so the future app and the web version share one API and one database.

## Product structure (app version)

- Bottom navigation is icons only, no text; Discovery has Following / Discover / Nearby tabs.
- Activity types renamed: climbing -> mountaineering, sea fishing -> fishing, zipline -> Skyline (aerial ropes); "post a guide" -> "post a work"; works = photos + guides.
- Discovery cards are two columns of vertical photos; tapping opens a full-screen swipeable detail view.
- Profiles: likes first; ranks by time in the community (Iron -> Bronze at 1 month -> Silver at 2 months -> Gold at 4 months -> doubling -> Diamond -> King -> Honor King -> Legend King); level capped at 75; state badges and sport badges shown merged.
- Shake was removed from the app and will not be added back.

## Web version scope (decided 2026-12-26)

- Features removed from the app are restored (food map, community, carpooling, shake, etc.).
- Five sections in order: Outdoor Sports -> Hobbies -> Food -> Local Life Services, plus New York Travel.
- Aimed at Chinese tourists, international students, new immigrants and foreigners interested in Chinese culture; New York food, fun, living and transport info, plus newcomer settling-in information (Chinatown-168-style classifieds: housing, jobs, second-hand, etc.).
- Domain: millnyc.com (registration is stuck at a Porkbun password reset; not completed, not charged).
- Deployment plan: free servers — Oracle free tier runs the backend + database, Cloudflare handles the front end / DNS / images; nothing is registered or started without authorization.

## Team division of work

- Feifei and Diecai: testing and finding problems; Ben: new-user trial and retesting; Anthaniel: trial use and suggestions; Wenwen: fixing problems and summarizing.
- The team works day to day in the CEO Office Space.

## Known open items

- Web version identity binding: on retest Ben still appears as a guest with no sign-up / login entry (P0, being fixed).
- 512px guide images: the image-URL refill entry was blocked twice by security review (needs a low-level channel that pins verified IPs); waiting for the owner's decision; the 26 guide images are not yet replaced.
- Data migration is incomplete: post bodies migrated; messages, trips, friend relations, guide likes, route photos and saved places not fully migrated; follower/like counts were carried over as numbers, not recomputed.
- Undecided product questions: women-only visibility, privacy defaults, membership pricing, cross-city filtering.
- Lightweight direction (decided 2026-12-27): follow Nomadtable — small size, full features; heavy capabilities such as maps and positioning call the phone's system services; features split small and loaded on demand.

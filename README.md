# JTA6: Jude Travels (St.) Augustine

An open-world St. Augustine game starring Jude the Dude, Luke Skywalker and Citrus. Made by Mom.

## Files
- `index.html`, `logo.webp`, `logo-sm.webp`: the game
- `api/saves.js` and `package.json`: cloud saves (Neon database), so progress roams between devices

## Deploy on Vercel
1. Import this repo at vercel.com/new. Framework preset: **Other**. Leave build settings empty. Deploy.

## Turn on cloud saves (Neon)
1. In the Vercel project, open **Storage**, choose **Create Database**, pick **Neon**, and connect it to this project. That adds `DATABASE_URL` for you.
2. In **Settings > Environment Variables**, add `FAMILY_CODE` with a secret word only your family knows.
3. Redeploy (Deployments > the latest one > Redeploy).
4. In the game, tap **Start game** (or **Switch player**), type the family code under **Play on any device**, and tap **Connect**. Do this once on each device.

Without the database the game still works; saves just stay on each device.

## Bonus worlds (unlocked at 100%)
Finishing everything in St. Augustine opens a gift card from Mom and the **Worlds** button:
- **New Smyrna Beach**: Beach Week (aunts, Myles fish-off, inlet surf, pizza night, the Ice Queen truck, Luke who was supposed to be at the kennel)
- **Moon Base Jude**: low-gravity space world (rocket launch, docking, asteroid run, moon hoops, floating Luke)
- **Jude's Amazon Expedition** (`rainforest.js`): river journey game with a marine biology research log

Gift code (Missions → "Got a gift code?"): `MILLIONWORDS`

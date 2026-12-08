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

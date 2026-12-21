# Language Quest
Chinese, French and German practice as an offline-capable web app. No build step: serve the folder (GitHub Pages works).

## Optional shared leaderboard
The app is complete without it. To enable it:
1. Create a Supabase project and run `supabase.sql`, then `supabase-leagues.sql`, in the SQL Editor.
2. Put the project URL and **publishable** key into `const LB` in `index.html`.

There are no logins, so scores can be faked.

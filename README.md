# Happy New Year 2027 ✨

A festive greeting website you can share with anyone. Everyone sees the same warm Happy New Year 2027 message. Only the name in the link changes.

| Link | Heading |
| --- | --- |
| `https://<username>.github.io/<repo>/` | Happy New Year! |
| `https://<username>.github.io/<repo>/?mama` | Happy New Year, Mama! |
| `https://<username>.github.io/<repo>/?papa` | Happy New Year, Papa! |
| `https://<username>.github.io/<repo>/?ate-anna` | Happy New Year, Ate Anna! |
| `https://<username>.github.io/<repo>/?tito+boy` | Happy New Year, Tito Boy! |
| `https://<username>.github.io/<repo>/?kuya%20mark` | Happy New Year, Kuya Mark! |

Hyphens, underscores, and plus signs become spaces, and the name is shown in Title Case. Names are not case-sensitive (`?Mama` works too). `?to=mama` and `?name=mama` also work.

Add `?preview` (for example `?mama&preview`) to show small links at the bottom for switching between Mama, Papa, and the no-name page. Visitors never see these otherwise.

## Files

- `index.html` — the page, design, and animations.
- `messages.js` — the universal message and badge. **This is the only file you need to edit.**

## Put it on your personal GitHub Pages

1. Sign in to your **personal** GitHub account.
2. Click **+** (top right) → **New repository**.
3. Name it, for example `happy-new-year-2027`. Choose **Public**, then click **Create repository**.
4. On the new repo page, click **uploading an existing file** (or **Add file → Upload files**).
5. Drag in `index.html` and `messages.js` (and `README.md` if you like). Click **Commit changes**.
6. Go to **Settings → Pages**.
7. Under **Build and deployment → Source**, choose **Deploy from a branch**.
8. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
9. Wait a minute or two, then refresh the Settings → Pages screen. It will show your link:
   `https://<username>.github.io/happy-new-year-2027/`
10. Share a link with the person's name at the end, for example:
    - `https://<username>.github.io/happy-new-year-2027/?mama`
    - `https://<username>.github.io/happy-new-year-2027/?juan`
    - `https://<username>.github.io/happy-new-year-2027/?ate-anna`

You do not need to add each person to the code. Any name in the link works.

To update later, open the file on GitHub, click the pencil icon, edit, and **Commit changes**. The live site updates within a minute or two.

## Change the message

Open `messages.js` and edit `badge` or the text inside `paragraphs`. Keep the quotes and commas as they are.

## Optional: a custom message for one person

At the bottom of `messages.js` there is a commented `overrides` example. Uncomment it if you ever want one name to have its own message. Leave it commented to keep the same message for everyone.

## Notes

- If the page ever shows a blank message, a missing comma or quote in `messages.js` is the usual cause.
- Animations respect the visitor's "reduce motion" device setting.

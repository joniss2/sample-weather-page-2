# Sample Weather Web Page

A small weather web page, made to be experimented on. It is plain HTML, CSS,
and JavaScript with no dependencies and no setup. Everything in here is
disposable, so try whatever you like.

> **This is a practice project.** Nothing you do here touches your own code,
> and if it gets messy you can delete the folder and open a fresh copy from
> the welcome screen.

## See it run

Open `index.html` and switch to Preview. You should see a forecast for
Fairview. If one of the numbers looks like the surface of Venus, that is not
your fault; see below.

## Try asking Zide Assist to...

- "Explain what this project does" to see how it reads code.
- "The page shows an absurd temperature. Find the bug and fix it" (there is
  one, on purpose). Check the preview of `index.html` before and after.
- "Show the humidity on the current conditions card" and watch it edit a file.
- "Finish the five-day forecast in `src/forecast.js`" for a bigger change.
- "Undo everything you just did" to see changes reverted with git.

## Look around while you're here

- The **Commits** tab already has history to browse. The bug arrived in one of
  these commits; can you spot which?
- The **Branches** tab has a spare branch, `add-wind-chill`, with a
  half-finished "feels like" feature. Switch to it, finish it, or merge it.
- The **Staging** tab shows every change, yours or the agent's, before it
  becomes permanent.
- `tests.html` runs a few assertions right in the preview, with no test
  runner. Ask Zide Assist to add a test for the bug it fixed.
- The `?` on any tab opens its guide in the docs panel.

## The files

| File | What it is |
| --- | --- |
| `index.html` | The page. Open it in Preview to see the forecast. |
| `styles.css` | All the styling, including cards the code does not build yet. |
| `src/weather.js` | Renders the current conditions card. |
| `src/temperature.js` | Unit conversion and formatting helpers. |
| `src/forecast.js` | The five-day view. Half-built, on purpose. |
| `data/observations.js` | Canned readings, so no network or API key is needed. |
| `tests.html` | Zero-dependency tests that run in the preview. |

## When you're ready to go further

This folder has no remote, which is why the app shows no push or pull
controls. To try the collaboration features:

1. Connect your GitHub account in Zide.
2. Use Zide's publish flow to publish this playground as a repository of
   your own.
3. Ask Zide Assist to "file an issue for each TODO in the code" and watch
   the Issues tab fill up.

Done exploring? Delete the published repository from your account and this
folder from disk. The welcome screen can always make you a fresh one.

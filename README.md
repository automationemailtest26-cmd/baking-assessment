# My Baking Assessment Simulator

A mobile baking game with Soft Rolls, Chiffon Cake and Swiss Buttercream. It includes practice and assessment modes, ingredient weighing, animated pouring, equipment choices, procedure tasks, oven controls, troubleshooting and a final performance review.

## Play as a standalone file

Open `index.html` in a modern browser. There is no build step, backend, package installation or account requirement. The file contains its own fonts, artwork and game logic, so the game works offline as soon as you save it. Some phones restrict opening local HTML files. For those phones, use the hosted app and Add to Home Screen.

## Publish to GitHub Pages

1. Upload `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, and the icon files and font license files to the repository root. Upload the extracted files, not the ZIP archive. Include this README if desired.
2. In the repository, go to Settings → Pages. Under Build and deployment choose Deploy from a branch, then select `main` and `/ (root)` and save. Choose the actual branch if it has a different name. GitHub Pages must be available under your repository's visibility and account plan.
3. Wait for the Pages deployment to finish, then open the URL GitHub provides.

For `automationemailtest26-cmd/baking-assessment`, the expected address after a successful deployment is `https://automationemailtest26-cmd.github.io/baking-assessment/`.

That address is independent of the ChatGPT Cloud environment. Standard GitHub Pages publishing makes the game publicly reachable. There are no application sign-in controls.

## Install on a phone

Load the hosted game online once. Open Install / offline play on the home screen and wait for the ready message.

- iPhone or iPad — open in Safari, use Share → Add to Home Screen, and enable Open as Web App if offered.
- Android — open in Chrome and choose Install app or Add to Home screen from the browser menu. Browser wording and install support vary.
- Computer — use the browser's app install control when available.

The service worker caches the game for offline play. Installation and cache support require HTTPS or localhost. Clearing site data removes the offline copy and saved preferences. Offline availability also depends on the browser retaining its cache.

## Local development

Run `python3 -m http.server 3000` from this folder, then open `http://localhost:3000`. Opening `index.html` directly also works, but does not install a service worker.

## Update the hosted game

Change the files and commit to the Pages branch. When changing cached assets, increment the cache version at the top of `sw.js`. Load the updated app online, then reopen it if necessary.

## Data and assessment behavior

Settings and earned badges stay in the current browser's local storage. They do not sync between devices. Closing or reloading the game resets the current attempt.

Assessment mode withholds feedback until the final presentation. This is a self-study application with client-side scoring. Its source code contains the answers and it does not provide tamper-resistant examination records.

The adjustable default pass threshold is 80%. It is practice scoring, not an official TESDA grading standard. Recipe quantities follow the supplied home-practice guide with approximate gram conversions and accepted ranges. Confirm the soft-roll flour and chiffon baking powder with the instructor. The chiffon baking time remains unset and unscored unless configured. Swiss roll cake is not a separate recipe in this version.

## Fonts

Fraunces and Nunito are embedded in `index.html` and distributed under the SIL Open Font License. The corresponding license texts are in the `*-OFL.txt` files. No software license has been selected for the game source.

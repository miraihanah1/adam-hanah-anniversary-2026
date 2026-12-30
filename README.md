# Adam & Hanah ♡

A six-month scrapbook for 20 December 2026. It works offline. Extract the ZIP and open `index.html` in your browser, then tap the envelope. Open the whole extracted folder in VS Code to edit it. There is nothing to install.

## Add one picture first

1. Copy your favourite photo to the `images` folder. Name it `us.jpg` if it is a JPEG. For a PNG, WebP or other JPEG, use the actual filename and extension.
2. In `config.js`, find the line starting with `cover:`. Change only that line, preserving the comma.

   ```js
   cover: "images/us.jpg",
   ```

3. Save and refresh. Open the envelope to see your Polaroid. You can tap the picture to see it uncropped.
4. Fill as many other slots as you like. Match every capital letter and extension exactly. Use forward slashes. Keep the quotation marks. A blank path (`""`) displays a keepsake with your initials.

| Where it appears | Photo keys in config.js |
| --- | --- |
| Main Polaroid | `cover` |
| Story in order | `met`, `firstChat`, `official`, `firstDate`, `favourite`, `sixMonths` |
| Album in order | `memory01` through `memory08` |
| Forever message | Reuses available pictures automatically |

For example, you could ask Copilot this after placing files in the folder.

> Edit only config.js. Use images/us.jpg for cover, images/first-date.jpg for firstDate and images/smile.jpg for memory01. Check that the filenames exist first. Leave all other slots untouched. Do not publish.

## Make the details yours

- In `content.js`, edit the timeline, gallery captions, little notes, nicknames, reasons, quiz, full letter and secret. Dates that Adam hasn't supplied are blank. Add your own date inside the empty quotes. The quiz uses answer numbers starting at 1.
- In `config.js`, leave `SONG` empty for silence. If you have audio you can share, put it in `music` and set `const SONG = "music/ours.mp3";` using the real filename. Audio only starts after the opening tap.
- The clock starts on 20 June 2026 at midnight in Malaysia. Both time settings are in `script.js`. The introduction and closing lines are in `index.html`.
- To test both answers, reload the page between tries. The site stores no answers and sends no messages.

## Share with care

Assume a published GitHub Pages site is public, even with a private repository. A public repository also exposes its files and commit history. Only publish photos, audio and text you both feel comfortable making public. The envelope and hidden heart are part of the surprise and provide no access control. You can also enjoy the site together by opening the local copy.

## Set up GitHub Pages

1. Create a GitHub repository. If you use GitHub Free for a personal account, publishing with Pages requires a public repository.
2. Upload or commit the **contents** of the extracted folder to the `main` branch, including the fonts, images and any music you use. Keep `index.html` at the repository root. Upload the individual files and folders, leaving the ZIP out of the repository.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/(root)**, then **Save**.
4. When the deployment finishes, open **Visit site**. Check the photos and the last question on your phone before sharing the link.

GitHub’s [publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) covers these settings. See [creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) for plan and visibility information.

The bundled Playfair Display, Caveat and Jost fonts have their licence notices in `fonts/`.

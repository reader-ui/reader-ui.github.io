# Twin City Ride on GitHub Pages

This folder contains a playable build of the Taipei and New Taipei free-roam game. You can publish the extracted files directly. No Node installation, build command, API key or game server is required.

## Publish with GitHub Desktop

1. **Extract the ZIP once.** Open the folder containing `index.html`. Keep `assets/`, `data/`, `.nojekyll`, `manifest.webmanifest`, `icon.svg`, `NOTICE.txt` and `README.md` alongside it. In Finder, press **Command + Shift + .** to show hidden files such as `.nojekyll`. Leave the individual `.gz`, `.bin` and `.zip` files inside `data/` intact, including `data/garage.zip`.
2. **Create a dedicated repository** on GitHub, for example `taipei-drive`. Choose **Public** for GitHub Free. Initialize it with a README so you have a default branch. A dedicated repository keeps these game files separate from your existing homepage.
3. In GitHub Desktop, [clone the repository](https://docs.github.com/en/desktop/adding-and-cloning-repositories/cloning-and-forking-repositories-from-github-desktop). Copy the contents of the extracted folder into that repository. Replace the new placeholder README with this one. Confirm that `index.html` is at the repository root. Keep the folder structure and filename case. The site contains hundreds of files, so GitHub Desktop is easier than the [browser uploader](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).
4. **When you are ready to publish**, review the changes in GitHub Desktop, [commit them to the default branch](https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop) and choose **Push origin**.
5. On GitHub, open the repository’s **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose the default branch (usually `main`), choose **/(root)**, then **Save**. See [GitHub’s publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
6. Wait for the Pages deployment to finish, then choose **Visit site** in the Pages settings. A project named `taipei-drive` normally appears at `https://YOUR-USERNAME.github.io/taipei-drive/`. The game uses relative asset paths, so you can rename the repository.

## Check the game

Select **Start exploring**. Accelerate with **W** or **↑**, steer with **A/D** or **←/→**, and brake or reverse with **S** or **↓**. Hold **Space** while turning to drift. There is no separate boost key. **R** repairs or recovers the vehicle. Use **G** for the garage, **F** to walk or return to your vehicle, and **I** to talk nearby. Touch controls appear on phones.

Press **M** or tap the map button. Search **25A** to see the paired Taipei exits, or **17A** to compare the two Neihu ramps. The numbered lines show where each branch leads. Select a matching row to preview that route, or choose **Start 225 m before exit** to drive the approach yourself.

For any pin, select **Route** for a preview from your vehicle. Check the arrival direction and road level, then select **Follow route** for optional directions. **Explore here** moves you to the map pin. You can clear the route with **×** and roam freely.

### Try a stacked interchange

In **Places**, select **Civic Boulevard Expressway** to start on the viaduct. Press **M** to inspect the street below. At close zoom, use the level control to switch between stacked roads. Select a lane before choosing **Explore here** to start on the chosen carriageway. Open **Settings** to tune turning response.

**Settings → Junctions & ramps** defaults to **2 lanes minimum**. A widened one-way ramp has two lanes in its travel direction. A widened two-way approach has one lane each way. Wider roads keep their existing lanes. The map labels changed sections **Play layout**. Choose **Mapped widths** to restore the source geometry. This choice is saved in the current browser.

### Drive through the tunnels

Open **Places**, search for **Bitan Tunnel**, and hold **W** or the accelerator. With steering assist on, follow the main road through the lit tunnel and out into daylight. Watch for the next entrance along the same road. Switch camera views with **C** or press **F** to explore on foot.

## Preview before publishing

If Python 3 is installed, open Terminal in the extracted folder and run

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/) and stop the server with **Control + C** when finished. Loading the game through HTTP allows browser modules and workers to run.

## Troubleshooting

- **404 or a README instead of the game** — Check that the selected [publishing folder](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) contains `index.html` directly. A ZIP alone or an extra folder level prevents Pages from finding it.
- **Missing streets or buildings** — Check the `data/` and `assets/` folders and `.nojekyll`. Keep the original filenames. After updating, reload the site and allow the first area to download.
- **Slow graphics** — Use **Settings** to lower graphics quality. Start with the bundled scenery. Higher-detail online layers depend on external services and network conditions.
- **Blank screen** — Try a current browser with WebGL 2 and hardware acceleration enabled.

The map, directions and 3D models are for play. Road data, estimated heights and lane layouts may differ from the real city. See [map and scenery credits](data/SOURCES.txt), [software notices](NOTICE.txt) and [font licenses](assets/font-licenses.txt).

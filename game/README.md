# Twin City Ride on GitHub Pages

This folder contains a playable build of the free-roam game set in Taipei, New Taipei and the Taoyuan Airport area. You can publish the extracted files directly. No Node installation, build command, API key or game server is required.

## Publish with GitHub Desktop

1. **Extract the ZIP once.** Open the folder containing `index.html`. Keep `assets/`, `data/`, `.nojekyll`, `manifest.webmanifest`, `icon.svg`, `NOTICE.txt` and `README.md` alongside it. In Finder, press **Command + Shift + .** to show hidden files such as `.nojekyll`. Leave the individual `.gz`, `.bin` and `.zip` files inside `data/` intact, including `data/garage.zip`.
2. **Create a dedicated repository** on GitHub, for example `taipei-drive`. Choose **Public** for GitHub Free. Initialize it with a README so you have a default branch. A dedicated repository keeps these game files separate from your existing homepage.
3. In GitHub Desktop, [clone the repository](https://docs.github.com/en/desktop/adding-and-cloning-repositories/cloning-and-forking-repositories-from-github-desktop). Copy the contents of the extracted folder into that repository. Replace the new placeholder README with this one. Confirm that `index.html` is at the repository root. Keep the folder structure and filename case. The site contains hundreds of files, so GitHub Desktop is easier than the [browser uploader](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).
4. **When you are ready to publish**, review the changes in GitHub Desktop, [commit them to the default branch](https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop) and choose **Push origin**.
5. On GitHub, open the repository’s **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose the default branch (usually `main`), choose **/(root)**, then **Save**. See [GitHub’s publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
6. Wait for the Pages deployment to finish, then choose **Visit site** in the Pages settings. A project named `taipei-drive` normally appears at `https://YOUR-USERNAME.github.io/taipei-drive/`. The game uses relative asset paths, so you can rename the repository.

## Check the game

Choose **Fly**, **Ride MRT** or **Boats** on the opening screen for other ways to travel. **Continue driving** and **Continue on foot** restore a previous street position when one is available.

Open **Journal** or press **R** on the street to browse 30 optional trips covering 145 places. Try **Under Taipei 101** on foot or **Shop streets** by car. **Taipei streets**, **New Taipei streets** and **River crossings** each have six driving starts. Visit the stops in any order to collect stamps. Choose **Route** and follow directions to earn a car stamp, or use **Visit now** to jump there. Finish a trip and open it in the journal to save a postcard. Stamps and return points stay in this browser on this site.

Select **Start exploring**. Accelerate with **W** or **↑**, steer with **A/D** or **←/→**, and brake or reverse with **S** or **↓**. Hold **Space** while turning to drift. There is no separate boost key. Your car stays driveable after a collision. Dents fade automatically without a repair button or a wait for engine power. The height readout next to **Tow** shows the estimated level above or below the street. Use **Shift + R** or **Tow** to move to a nearby road. Use **G** for the garage, **F** to walk or return to your vehicle, and **I** to talk nearby. Touch controls appear on phones.

For a short drive, add `?place=yonghe-road`, `?place=wenlin` or `?place=chongyang-bridge` to the site address. Try either of the two new scooters in the 72-vehicle garage. Press **C** for the hood camera or **N** to see the signs at night.

For a first drive, open **Settings**. **Steady camera** keeps the chase distance and field of view stable at speed, smooths turns and suppresses impact flashes. Choose **Narrow**, **Standard** or **Wide** under **Field of view**. **Sharp** adjusts resolution to your frame rate. Try **Balanced** or **Performance** if movement stutters. **High res** keeps a fixed resolution. **Road handling** varies acceleration, braking and grip by vehicle. Switch it off for arcade handling.

For the new shopfronts, choose **Places → Streets**. Try **Dihua Street** for arched upper floors, red lanterns and displays of dried goods. **Da’an Road** has tea counters and rows of parked scooters. Press **C** once for the hood camera or **N** for Blue hour. Other starts include **Ningxia Road**, **Xinyang Street** and **Zhongshan Road · Fuzhong** in Banqiao. You can also add `?place=dihua` to the game URL to start the drive immediately.

The buildings and stock are illustrations. Some signs use nearby mapped names, while others describe a type of shop. In Performance mode the game draws fewer display windows and upper floors. Leave **Fill gaps in city blocks** on for the fullest street view.

For a close look at the vehicle models, open the garage and rotate a taxi, a motorbike or a concrete mixer. In Xinyi, try walking to the planted balconies at **Tao Zhu Yin Yuan**. The street signs, shop windows and bicycle docks show their smallest details at walking distance. Nearby models share geometry, and distant models omit small fittings.

**Neighbourhood drives.** In **Places**, choose **Streets** or **Bridges** for 36 additional neighbourhood starts and 12 more river crossings. The garage has 12 additional models, including four scooters. Try `?place=macarthur-bridge` or `?place=yongkang`. For Taoyuan, open **Journal → Qingpu by road** or add `?place=qingpu-station`, `?place=qingpu-museum` or `?place=qingpu-ballpark` to the game address. Park with **F** to explore on foot.

**Optional deliveries.** Open **Journal** with **R** and choose **Local delivery**. Drive to the marked stop and brake to complete the job. Earn points for a clean run and an on-time arrival. Points and streaks stay in this browser. All vehicles, destinations and flights are available from the beginning.

Choose **Places → Airports** to start at Taipei Songshan or Taoyuan Terminals 1, 2 or 3. The plane button in the city switch goes straight to Taoyuan Terminal 1. At Terminal 2 choose **Arrivals** for ground-level pickup or **Departures** for the modelled upper road. Search **T3** for the construction site. The lower approach passes the arrivals frontage. Use the cross street between Hangzhan South and North roads to reach the upper loop. The Terminal 3 roads, concourse clearances and freeway approach heights are estimates for the game. Search **Freeway 2** for starts toward Yingge and the airport. Press **F** to park, **C** to switch walking views and **Z** or **X** to sidestep. Hold **Shift** to run. Press **F** to return to the vehicle. The buildings and aircraft are stylized, with simulated movement around the terminals.

Press **M** or tap the map button. Search **25A** to see the paired Taipei exits, or **17A** to compare the two Neihu ramps. The numbered lines show where each branch leads. Select a matching row to preview that route, or choose **Start 225 m before exit** to drive the approach yourself.

For any pin, select **Route** for a preview from your vehicle. Check the arrival direction and road level, then select **Follow route** for optional directions. **Explore here** moves you to the map pin. You can clear the route with **×** and roam freely.

### Choose your aircraft

**New flights over Osaka Bay and Xiamen.** Choose **Garage → Airplane** and pick an aircraft. The globe on the flight panel opens the four options below. On a keyboard press a number while flying.

| Key | Destination | Start |
| --- | --- | --- |
| 6 | Osaka Kansai (KIX) | Depart runway 06R. Use **Start on final** to approach 24R. |
| 7 | Xiamen Gaoqi (XMN) | Depart runway 05. Approach the opposite end on 23. |
| 8 | Rinku Town | Look for the Gate Tower, observation wheel, seaside park and rail interchange. |
| 9 | Jimei Bridge | Follow the bridge across the channel toward Gaoqi. |

The two flyovers begin in altitude hold at 360 m. Tap **Climb** or **Down** to take over. Use **Auto land** for a guided return to the local field. The back arrow or **Esc** restores the Taiwan street position. The 9 km local practice limit at each overseas airport lifts during a route. When stopped at KIX or XMN, choose **Drive** or press **Shift+F** for nearby roads. You can also enter through **Overseas** or the **Places** menu, then select Osaka Bay or Xiamen.

**Street navigation.** Choose a destination on the map and compare Fast, Short and Local directions. The guide shows distance, estimated time, upcoming turns and a warning when you drive against the route.

**Airport roads.** Choose Routes to set a GPS destination or start an optional timed delivery. Keep left in Osaka and right in Xiamen. Cross Sky Gate Bridge toward Rinku Town or take Jimei Bridge from Gaoqi. The airport roads and districts are compressed, hand-built interpretations. Return to a runway with the plane button or use the pause menu to return to Taiwan.

**Fast jets and flight map.** In the garage, select the Kestrel to try the Sunrise and Tide wing designs. They share the Kestrel flight model. The map shows nearby runways, land, water and course guidance. Use + and − for range, Auto to return to automatic zoom and the map button to fold it away.

The four aircraft use individual dimensions in metres. Gear compression, sliding, bank angle, the part that struck an obstacle and the direction of contact affect the response. Structural damage, terrain and airport geometry are approximations for play. Mapped features retain local scale. Many heights, facades, smaller roads, nearby blocks and distant hills are illustrative. Flight controls and runway data are for the game only.

Open **Garage → Airplane** and choose the Islander twin turboprop, Kestrel fighter, Arrow delta jet or Meridian passenger jet. **Here** and **5** park the aircraft at your current spot, facing your direction with the wheels on the same road level. Choose an open area with room for the wings. **Taoyuan** and **Songshan** start on their runways. Choose **Air start** to begin at 360 m above your spot instead.

Press **T** on the ground for a 30 km/h taxi limit. Press it again for takeoff power. In the air, **O** holds your current altitude while you steer and adjust power. Pitch up or down to take over. The Kestrel and Arrow can both cruise above 1,000 km/h with the gear and flaps retracted. Fly freely across the regional map. At the edge the aircraft turns gently inland. Flying, cockpit displays and airport models work with the packaged scenery.

**Try the cockpit.** Press **V** or tap the camera and hold **W** to take off. To pull the nose up yourself, open **Controls** with **K**, switch **Auto rotate** to **Manual rotation** and hold **↑** at the displayed rotation speed. Tap the centre display to reopen the controls. Use the switches under the displays to adjust trim, gear, flaps, assistance, runway and map range. The flight display shows airspeed in knots and altitude in feet, with km/h and metres above ground alongside. The default view limits horizon roll. **Full bank** follows the aircraft.

**Land anywhere.** Find a clear stretch of ground, road, elevated deck or broad roof with room for the wings and rollout. Press **M** or tap **Land ahead**. You keep steering with **A / D** or the arrows while the plane slows, sets gear and flaps, flares and brakes. The distance estimates touchdown over level ground. A ridge can delay it. Give yourself several kilometres when flying a fast jet. Pitch, power, brake or press **M** again to take over. On mapped open water all four aircraft can splash down and take off again as a game feature.

**Fly it by hand.** Use **S** to reduce power or hold **Space** for the airbrake. Level the wings, line up with **Q / E** and press **↓** to descend. Corrections get smaller close to the surface. If you are sinking quickly, tap **↑** to flare, then ease down. A sustained pull with power climbs away. Hold **Space** after touchdown to stop. Wet pavement needs more stopping room. Release **W** before taking off again.

**Hold landing speed.** In the air, press **5** or open **K → Landing speed**. The throttle and airbrake aim for the speed shown on the display. You fly the approach, choose where to touch down and apply the wheel brakes. Allow several kilometres to slow from jet speed. Change power, brake or press **5** again for manual throttle. You can still set gear and flaps yourself.

**Land at an airport.** **Tab** selects the runway reference. **J** or **Start on final** puts the aircraft on a trimmed manual approach 3.4 km out. Keep the diamond centred using small corrections. Below about 8 m, ease the nose up and hold **Space** once the wheels touch. For an assisted landing from your current position press **L**. **P** flies the whole trip, including takeoff, landing and braking. Steer to take over at any time. All guidance is optional and designed for the game.

At **Places → Airports → Taoyuan T2 · Departures**, the two-lane ramps widen to three moving lanes beside the stopping strip. The cross-section follows the [airport planning study, figure 5.3-3](https://www.taoyuanairport.com.tw/uploads/img/companyimg/data/456feb30-8f4a-41fd-bb6b-9cc41279e4d0.pdf#page=255). The 8.8 m separation, curve radii, entrances and architectural details are game estimates. Choose **Taoyuan T2 · Arrivals** for the lower road.

While driving, the game starts reading nearby road and building data up to five seconds ahead. It keeps the highway network for your selected road layout in memory so the next interchange can appear before the surrounding streets finish loading.

Opening **Garage → Airplane** starts loading the ground, detailed road and rooftop textures, and 3D buildings together. The game looks ahead up to 19 seconds, or 14 in Performance. At jet speed it also checks the straight exit from a turn and the path into an opposite bank. The regional highway meshes stay in memory. The game keeps 2 m road sheets close to the aircraft and uses smaller 4 m sheets around the sides on supported browsers. A terrain overview covers the first frames while the 10 m regional surface arrives. Shops and pedestrians return as you descend. **Fill gaps in city blocks** controls estimated buildings independently of mapped roofs.

**Set up a flight.** Press **K** and choose **Smooth**, **Sport** or **Boost**. Sport is the default. Boost gives the quickest roll, tightest turns and most thrust. Hold **A / D** to bank and change direction. Release to level the wings. Sharp turns cost speed, and the bank limit eases near stall or on final approach. The cockpit map shows the predicted turn over the next 12 seconds, up to a half-circle. Use **[** and **]** to set a range manually. The game saves your handling choice for each aircraft. Taxi and automatic approaches keep their own limits. **Steady view** limits horizon roll and **Full bank** follows the aircraft.

**Check your clearance.** The nose, wings, belly and tail can strike loaded building outlines, airport terminal footprints and elevated road decks. Hard or gear-up landings cost speed. Hold **W** to take off again or press **R** to restart. These contact checks use simplified shapes. Checks cover the main structures. Trees, traffic and decorative details can still pass through a wing.

| During flight | Action |
| --- | --- |
| W / S · A / D · ↑ / ↓ | Add or reduce power, bank, climb or descend |
| Q / E · Space | Rudder or ground steering, airbrake or wheel brakes |
| 5 in flight | Hold landing speed or return to manual throttle |
| M | Land ahead or cancel the landing assist |
| Tab · J · L · P | Select runway, start on final, auto land at the airport, auto fly |
| Y / U · Kestrel and Arrow | Switch between twin laser, starburst and pulse wave. Hold U to fire while airborne |
| G · B · comma / period · X | Gear, flaps, pitch trim, reset trim |
| K · H · Z | Flight controls and sound, approach cues, pause or resume flight |
| C · V · N | Cycle chase, cockpit and wide views, toggle cockpit, day or night |
| Drag · double tap | Look around, centre view |
| I · [ / ] | Look over the panel in landscape at altitude or switch displays in portrait, change map range |
| 1 / 2 / 3 / 4 · R | Taoyuan, Songshan, parked here, airborne here, restart |
| T · O | Toggle the taxi limiter on the ground or altitude hold in flight |
| F · Esc | Explore nearby on foot, close controls or return to the previous spot |

Press **F** again on foot to drive. A runway landing leads to the terminal on foot. After an off-runway landing the game looks for a nearby street. All four aircraft are fictional and use simplified flight physics. The scenery uses illustrated ESA WorldCover textures, estimated distant buildings and mapped features. The optional effects are cosmetic. On the street, use **Q** to select and **J** to fire. Try the new scatter blaster, comet launcher, returning vortex disc and prism laser.

Search **37.2** or **44.3** in Places to drive the updated Freeway 3 corridor. On the Terminal 2 approach, follow the blue **T2 Arrivals 1F** sign left to pickup bays 21–30. Pavement and clearance heights are estimates for play.

### Try a stacked interchange

In **Places**, select **Civic Boulevard Expressway** to start on the viaduct. Press **M** to inspect the street below. At close zoom, use the level control to switch between stacked roads. Select a lane before choosing **Explore here** to start on the chosen carriageway. Open **Settings** to tune turning response.

**Settings → Junctions & ramps** defaults to **2 lanes minimum**. A widened one-way ramp has two lanes in its travel direction. A widened two-way approach has one lane each way. Wider roads keep their existing lanes. The map labels changed sections **Play layout**. Choose **Mapped widths** to restore the source geometry. The map and directions use distances along your chosen layout. This choice is saved in the current browser.

Open **Places** and search for **Zhongshan Road · City Hall** (中山路一段). The stretch beside New Taipei City Hall has two travel lanes each way. A pair of yellow lines separates opposing traffic. White dashes separate the two lanes going your way. The same lane count applies in both road layouts.

The lane count below the street name covers your current carriageway. **≈** marks an estimate and **Play** marks a section widened for driving. The distance to the next junction follows bends and slopes. It disappears where the next junction is unknown or you leave the road.

With **Steering assist** on, try **W** on Civic Boulevard Expressway. Tap **A** or **D** to move across, then release the key. The car should settle into the lane and look ahead through curves and merges. At a ramp ending in a T, it slows so you can choose the turn. Hold a steering key to take control, or disable the assist in **Settings**.

To check the freeway heights, search **Linkou descent**, **Taoyuan viaduct**, **Freeway 3** or **Wutu Creek** in Places. **ALT** shows the estimated altitude above sea level. **ABOVE** measures the deck above the local street surface. A bridge can climb even as the valley floor rises faster beneath it. Try saving a spot at Wutu Creek and returning to it after reloading.

The game combines terrain and surface grids, kilometre markers, mapped bridges and modelled grades. Heights and lane counts are estimates for play. Do not use the game for real-world navigation.

### Drive through the tunnels

Try these two starts in **Places**. Keep steering assist on and hold **W**, **↑** or the touch accelerator. The height panel beside **Tow** shows the drop from the surrounding street.

- **Fuxing North Underpass** (復北地下道) descends 6.4 m under Songshan Airport. Watch the ramp walls rise around the car before the roof begins. The exit opens to a road under the expressway.
- **Keelung Road Underpass** (基隆路車行地下道) goes down 12.6 m in Xinyi. Drive back up to street level or stop and walk along the raised service walkway.

The underpass distance counts down to the end of the exit ramp in your direction. On mountain roads the distance runs to the opening. The map shows the length of the named bore. Southbound Nangang and Shiding share continuous cover, so the countdown continues through the name change. You can stop, walk and save a spot underground.

On Freeway 5 the long Snow Mountain crossing is labelled **Hsuehshan Tunnel**. Signs, ventilation equipment and lighting are stylized. The game uses 59 directional length records from the [Freeway Bureau](https://www.freeway.gov.tw/Print.aspx?cnid=1290) and [Taipei City](https://data.taipei/dataset/detail?id=c493d546-420c-49f2-b992-af058252f293). Other lengths follow mapped streets. Underground depths and portal placement are estimates for play.

Open **Places**, search for **Bitan Tunnel**, and hold **W** or the accelerator. With steering assist on, follow the main road through the lit tunnel and out into daylight. Watch for the next entrance along the same road. Switch camera views with **C** or press **F** to explore on foot.

## Preview before publishing

If Python 3 is installed, open Terminal in the extracted folder and run

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/) and stop the server with **Control + C** when finished. Loading the game through HTTP allows browser modules and workers to run.

## Check the tunnel view

Open **Places**, search for **Bitan Tunnel** and hold **W** with steering assist enabled. As the exit approaches you should see the road through the opening, followed by the next tunnel. The green hillside should stay outside the driving lane. The height display uses the local street as its reference, so a tunnel through a mountain can be above street level.

## Troubleshooting

- **404 or a README instead of the game** — Check that the selected [publishing folder](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) contains `index.html` directly. A ZIP alone or an extra folder level prevents Pages from finding it.
- **Missing streets or buildings** — Check the `data/` and `assets/` folders and `.nojekyll`. Keep the original filenames. After updating, reload the site and allow the first area to download.
- **Slow graphics** — Use **Settings** to lower graphics quality. Start with the bundled scenery. Higher-detail online layers depend on external services and network conditions.
- **Blank screen** — Try a current browser with WebGL 2 and hardware acceleration enabled.

The map, directions and 3D models are for play. Road data, estimated heights and lane layouts may differ from the real city. See [map and scenery credits](data/SOURCES.txt), [software notices](NOTICE.txt) and [font licenses](assets/font-licenses.txt).

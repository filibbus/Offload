# Patch notes

Every version of Offload and what changed in it. The app shows these notes when an update is
available and again after it installs. Newest first.

How to write them: put changes under **Unreleased** as you go, grouped as Added, Improved and Fixed.
`npm run release -- patch` (or `minor`, or an exact version) turns them into the next version's notes.

## Alpha only (not in a release yet)

<!-- In the owner's and crew alpha builds only. Move a line into Unreleased once the owner has tested
it and says it can go to testers; `npm run release` only publishes what's under Unreleased. -->

- **One app, and the code opens it** (alpha). An Alpha code opens the alpha features in the same app everyone downloads, and gets the alpha builds. With no code, or once a code is revoked or has run out, any copy is Free. Your own computers are open with your owner token, which goes in the same box as a code. FTP and the AI assistant can now be switched on with an Alpha code.
- **Learn** (alpha). Short guides to the basics: your first backup, your folders, when a card is safe to format, keeping two copies and editing in your own app. Each has a button that opens the right screen. New copies start with a three-step intro you can skip. Hide Learn any time in Settings › General.
- **A-roll and B-roll folders** (alpha, Creator). On the Shoots page, A-roll and B-roll puts the clips with people talking in one folder and the rest in another, inside the shoot, for whichever app you edit in. The backed-up clips stay where they are and it takes no extra space. Drag a clip to the other folder and it stays there, and your Resolve bins follow. exFAT drives can't do this, and the app says so.
- **Pick where the film is going** (alpha, Resolve Studio). In the Send to Resolve window, choose YouTube, YouTube Shorts, Instagram, TikTok, X or Facebook. The project gets the right size, and each place gets an export preset on the Deliver page. Presets you've changed are never replaced.
- **Pick takes** (alpha). On any shoot, old ones too, choose Pick takes. Wharf finds the shots you filmed more than once and plays the takes side by side. Pick yours, then see which one Wharf thought was sharpest and steadiest. Your picks are starred, and one button puts them on a new timeline in Resolve. Start again whenever you like.
- **Edit tools on every shoot** (alpha, Resolve Studio). Add recorder audio, Make another version and Group clips for grading are now on each shoot instead of the top of the page. They open that shoot's own project in Resolve, and you choose which timeline.
- **Client view** (alpha). On the FTP from camera page, open a clean second screen for the client: the newest photo big, the last few below, no file names. Pause it, hide a photo, or hold each one back a few seconds. It only shows the shoot you're on.
- **Interview transcripts** (alpha, Resolve Studio). Tick it in the Send to Resolve window and Resolve writes down what's said in the clips where people talk, and who says it, all on your computer. Search it in Resolve, or open the text in the shoot's Assets › Transcripts folder.
- **Multicam clips** (alpha, Resolve Studio). For shoots with two or more cameras, tick it in the Send to Resolve window. Wharf listens for moments filmed on more than one camera, lines them up in a multicam clip, and makes a first cut that follows the sound.
- **A-roll and B-roll** (alpha, Resolve Studio). Tick it in the Send to Resolve window and Wharf listens to each clip: people talking go in an A-roll bin, the rest in B-roll. Drag a wrong one across and it stays there. Later cards are sorted too.
- **Linked library** (alpha, Resolve Studio). In the Send to Resolve window, link a client's logo, music and graphics folders once. Every shoot for that client gets them in a Library bin. Nothing is copied, and a shoot can have its own set. Personal shoots share one.
- **Recorder audio under an edit you've already cut** (alpha, Resolve Studio). Choose Add recorder audio on the shoot. Wharf syncs by waveform or timecode and puts the recorder under every cut, on its own track, in a copy. Clips you made silent stay silent. When a shoot has recorder audio, the Dailies timeline is now ticked for you in Send to Resolve, with the sound already on it.
- **Vertical and horizontal from one edit** (alpha, Resolve Studio). When the edit is done, choose Make another version on the shoot. Wharf copies the timeline in the new shape and Resolve's Smart Reframe keeps the subject in frame. Your edit isn't changed. Later changes to one version don't reach the other, and titles need moving by hand.
- **Project file for the free Resolve** (alpha). On the shoot, choose Project file for Resolve, then import it with File › Import › Timeline. Your clips arrive on a timeline in the order you filmed them, recorder audio on a track underneath, and starred clips in a second file. Bins and automatic sync still need Send to Resolve and Studio.
- **Star the good takes on set** (alpha, Resolve Studio). Star clips and add a short note, even while the card copies. Send to Resolve puts them in a Selects bin with your notes on them.
- **Main drive missing? Keep editing from the second copy** (alpha, Resolve Studio). On the shoot, choose Use the second copy in Resolve. The clips switch over; timelines and grades stay as they are. Switch back the same way.
- **FTP from camera: live preview** (alpha). Photos appear on the FTP page as they arrive from the camera; click one to see it large. **End FTP session** stops the server once everything has arrived and been verified, wraps the shoot and offers Send to Lightroom.
- **Your own Resolve starting setup** (alpha, Pro, Resolve Studio). Pick a preset you saved in Resolve (Settings › DaVinci Resolve) and every new project starts from it: colour management, cache and the rest. Size and frame rate still come from the shoot, and projects you already have don't change.
- **Large photos open faster in the FTP preview** (alpha). Wharf no longer pauses while a big photo opens, and in a burst the photo you click doesn't wait for the small pictures first.
- **Export from Lightroom into the shoot** (alpha). After updating the Lightroom plug-in (Settings › Lightroom Classic › Update, then reopen Lightroom), the Export dialog has Export To › Wharf: Export to the Shoot. Each photo goes into its own shoot's Exports › Photos folder, with Lightroom's usual size, format and quality, so deliveries sit next to the backup. Photos from several shoots go to each one's folder; an optional subfolder (Web, Print) keeps versions apart; existing exports are kept unless you choose to overwrite. Photos that aren't in a Wharf shoot, or whose drive isn't connected, ask you where to go instead of guessing.
- **Roll names and camera letters** (alpha). Cards are now named the way DITs and editors name them: A001, A002 for the first camera, B001 for the next. Each camera gets a letter the first time it's backed up into a shoot (change it on the Shoots page, or give a camera in your kit a letter before its first card), and a card backed up again into the same shoot keeps its roll. The roll shows on the card screen, in the destination path, the card log, the backup report, the menu bar and as the reel name in Resolve. Only new shoots use roll folders (Footage/Sony FX3/A001 - label); shoots you already have keep their Card 01 folders, and nothing on your drives is moved or renamed.
- **Group clips for grading** (alpha, Pro). Clips shot in the same conditions go into one Resolve colour group, so a power grade on Group Pre-Clip changes all of them. Wharf matches them on picture profile, ISO, white balance, time and the colour of a frame, and never mixes cameras, even two of the same model. Use the button on the shoot: it shows the groups first and changes nothing until you confirm. Or tick it in the Send to Resolve window to group the Dailies timeline. It never touches a grade, clips you've already grouped stay where they are, and running it again only adds new clips. Sony clips only for now; others are listed and left ungrouped.

## [Unreleased]

### Improved
- If you have a tester code, it now says Professional at the bottom of the sidebar. It opens the same features as before.

## [0.4.5-beta.1] - 2026-12-22

### Added
- **Choose each shoot's folders**. When you start a shoot, Folders shows what it'll get: turn Audio, Music, Voiceover, LUTs, Other assets or Exports on or off, and add your own, like Project. Tick the box to start every new shoot that way. On the Shoots page, every shoot has a Folders button to add more later, old ones too. A folder with files in it always stays, and one you left out is still made when a file needs it.
- **See where a backup goes**. The card screen shows the shoot's full location before you back up. Afterwards you can copy it, to paste into Premiere Pro, Final Cut, CapCut or any other app's import window.

### Fixed
- The card screen no longer tells you to star the good takes when there are no stars to press. That one is still being tested.

## [0.4.4-beta.1] - 2026-12-22

### Added
- **Three plans: Free, Creator and Professional.** Settings › Plans lists what's in each. Backing up is free for good and needs no code. Creator and Professional are coming soon; until then a free code opens them, with nothing to pay.
- **Codes for one plan.** A code can open just Creator, or Creator and Professional. Beta testers' codes still open everything, so nothing changes for you.

### Improved
- **You can see which plan a feature is in.** Anything your code doesn't open stays in view, marked Creator or Professional, and your settings for it are kept.

## [0.4.3-beta.1] - 2026-12-22

### Added
- **Check before you leave**. When a card finishes, Wharf names clips worth another look while you can still reshoot: damaged or cut short, no sound, no recorder audio, or an odd frame rate. It can't judge focus or how the sound is.
- **Pick clips under each day**. On the card screen, untick a clip or photo to leave it on the card. The day's box ticks or unticks them all. A card with clips left on it still says Don't format.

### Improved
- **A stricter check after copying.** Wharf now reads each copy back from the drive itself. Before, the computer could answer from its own memory, so a drive that stored a file wrongly could have passed. This covers card backups, second copies and FTP. If a drive won't allow it, Wharf tells you.
- **Choose how shoot folders are named.** Settings › Backups: date first (2026-12-04 Wedding) or name first (Wedding 2026-12-04), set separately for video and photo shoots. Resolve projects and Lightroom collections follow. Shoots you already have keep their names. Lightroom users: update the plug-in after this.
- **What works with your editing app** is listed in Settings › General and on the website.
- **Send to Resolve brings your music and voiceover.** Audio in the shoot's Assets › Music and Assets › Voiceover folders goes into matching bins. It's never synced to camera clips or put on a timeline.
- **Free Resolve or Resolve Studio?** Settings › DaVinci Resolve now says what works with each version, and the Send to Resolve window says it needs Studio. If Resolve won't let Wharf in, the message no longer sends free users to a setting they don't have.
- **Finished videos and photos have their own folders.** New shoots get Exports › Videos and Exports › Photos (only the ones they'll use), and Send to Resolve sets the Deliver page to Videos, so films no longer land loose in Exports. Shoots you already have get Videos the next time you send them to Resolve; nothing already in Exports is moved.

### Removed
- **The LUT on log footage.** Wharf no longer converts log clips or puts a LUT on them, so your own grade (a CST, for example) starts from the camera's picture. LUTs already in your projects stay until you remove them in Resolve.

### Fixed
- **The Dailies timeline works for shoots already in Resolve.** Ticking it used to do nothing when the clips had been sent before.

## [0.4.2-beta.1] - 2026-12-17

### Added
- **Free and Pro.** Wharf now backs up cards with no code: verified copies, a second drive, filing by client and shoot, the card log, search and "safe to format" are free. A code from the owner unlocks **Pro**: Send to Resolve, Lightroom, proxies, backup reports, cloud copy and rename on backup. Pro features show a Pro tag until unlocked, and a code that runs out only pauses Pro; backups never stop. If you already have a beta code, you're on Pro and nothing changes for you.
- **Status plaque** above Settings shows what this copy is: Free, Pro · Beta tester, Pro · Crew or Owner. On Free it opens the code screen.

### Improved
- New shoots go under a **Wharf** folder in Resolve's Project Manager, and a Wharf collection set and keywords in Lightroom. Shoots you already have stay under Offload, so sending one again still opens its existing project and collection.
- The Lightroom plug-in is called Wharf in Lightroom (Plug-in Manager, and Library › Plug-in Extras › Add Photos from Wharf Now). Update it from Settings › Lightroom Classic, then reopen Lightroom.
- The website has a privacy page listing every time Wharf connects to the internet and what it sends.
- Settings is shorter: the long explanations fold into dropdowns.

### Fixed
- "About this drive" for a folder you added (a recorder export, a drone download) shows the drive it's on, instead of "Asking the system about this media…" for ever.
- Send to Resolve on Windows works when Wharf has to open Resolve itself. It used to contact Resolve before Resolve was ready, which broke Resolve's scripting until it was restarted, and the message wrongly blamed your Resolve preferences.
- Send to Resolve no longer gets stuck on "Opening project" when Resolve has an empty, never-saved Untitled Project open. If that project has work in it, Wharf leaves it alone and asks you to save it first.
- When Resolve is showing a message of its own, such as a software update, Send to Resolve waits up to a minute for you to close it, then says that's what is in the way instead of "Is another project busy?".

## [0.4.1-beta.3] - 2026-12-05

### Improved

- Groundwork for features coming soon. Nothing you use changes in this update: your shoots, settings and backups work as before.

## [0.4.0-beta.1] - 2026-12-05

### Added

- Offload is now called **Wharf**. Your shoots, settings, card log and backups stay exactly where they were, and Resolve projects and Lightroom collections keep their names. On a Mac, if Admin or your cloud copy asks for a key again after this update, enter it once. If your cloud copy is on, Wharf tells you, and uploads wait until you do.
- A new app icon and menu bar icon for Wharf: a pier over the water, in the same orange.
- Multi-day shoots. When you start a shoot, choose One-off or Multi-day. A multi-day shoot sorts footage into Day 1, Day 2… folders (by day then camera, by day only, or by camera only), and stays selected for each card until you wrap it. A new multi-day shoot starts on the first day of clips on the card, so a card that already has yesterday's footage starts at Day 1.
- When a card has clips from more than one day, you can tick which days to back up. Days you leave out stay on the card, and the card log keeps it on "Don't format" and says which dates are still only on the card.
- If a camera's clock looks wrong (1970, or a date in the future), Offload says so and lets you file the card under the right day.
- A card you back up again later in the same shoot keeps its card number.
- Settings › General: choose what happens when you plug in a card: open Offload, just notify you, or do nothing.

### Improved

- A new look, made for set: near-black, high contrast, numbers and timecode in a monospace font. The card screen opens with a slate (card number, camera, new clips, runtime, size), a bar showing what's backed up against what's new, and a clip log of every new clip with its timecode, length and format. Switch it to a grid of frames with List / Grid.
- Back up now lives in a bar along the bottom of the card screen, with what it will copy and where it goes. It stays on screen at every window size. While a card copies, the bar shows progress and Stop; when it's done, Eject and Show in Finder.
- Every screen fits the window: make it as small as 760 × 560 or as big as your monitor and nothing scrolls sideways. The sidebar folds to icons by itself in narrow windows.
- Each card in the sidebar has a tally light: red while footage is only on the card, amber while it copies, green when it's all backed up.
- The app always uses its dark look now, like Resolve and Premiere. The Light / Dark setting is gone.
- The menu bar window has the same look as the app: near-black, monospace numbers, a tally light for each card and the red Back up button.
- Screens, cards, pop-ups and the bottom bar now slide in with a quick fade (under a fifth of a second). Nothing moves while a card is copying. If you've turned on Reduce motion, they appear instantly.

## [0.3.0-beta.8] - 2026-12-05

### Improved

- Settings is now one page you scroll through. The categories stay down the left: click one to jump to it, and the one you're reading is highlighted as you scroll.
- The sidebar shows backup speed next to the percentage (e.g. "Backing up · 45% · 120 MB/s"), so you can see it from any screen.
- After an update, a small bar at the top says which version you're on, with a What's new button, instead of opening the full patch notes over your work.

### Fixed

- The Back up button in the main window works again. In beta.6 and beta.7 it didn't start a backup ("c is not defined"), and Scan again and Eject on the card screen had the same problem. Backing up from the menu bar wasn't affected.
- The beta code countdown now counts the days left correctly.

### Changed

- The beta check-in now also sends the day of your last backup (only the date, nothing about your files), so I can see who's using the beta. After a backup, Offload checks in at most once a day.

## [0.3.0-beta.7] - 2026-12-04

### Added

- Beta codes are now activated online once per computer: each code works on one Mac and one PC. Settings › Updates and feedback › Sign out of this Mac/PC moves it to another computer. Offload checks in about once a week and keeps working offline for 30 days. Already testing? Nothing to do: Offload checks your code once in the background (it only needs the internet once within 30 days).
- Settings › Testers (owner's alpha only): type a tester's name and email, make their beta code, then email it from your mail app or copy the message. Every tester's row lets you add or change their email and send or copy the invite again. Shows every tester and whether their code is still active.
- Invites now link to the download section of the website.

### Fixed

- On first launch, the crash-report question waits until you've entered your beta code (and until a required update is installed), so a new tester gets one thing to do at a time.

## [0.3.0-beta.6] - 2026-12-04

**Required update.** Older versions stop backing up until you update. Offload now needs your personal beta code; ask for one if you haven't got it.

### Added
- **Card log.** A new screen in the sidebar lists every card you've backed up, by shoot, and says plainly where each one stands: safe to format in camera (verified on 2 drives and the shoot is wrapped), keep for now (only one copy, or the shoot is still going), or don't format (files not backed up, or the backup didn't finish). Offload still never formats a card; you do that in the camera.
- **"Is this shoot finished?"** After a card is verified on two drives, Offload asks. Yes marks the shoot wrapped and its cards safe to format; Still shooting keeps the card as an extra copy; "I need the card now" clears it early and notes that in the log. Plug a cleared card back in with new footage and it turns red again.
- **Light or dark.** Settings › General: follow the system, or always use light or dark.
- **Private beta.** Offload now asks for your personal beta code the first time it opens. It's checked on your computer; nothing is sent anywhere. Settings shows who you're testing as and until when, and you're warned a week before a code runs out.
- **Fold the sidebar.** The button at the top of the sidebar folds it into a slim column of icons, so there's more room for the card or shoot you're looking at. Hover an icon to see its name. Offload remembers your choice.
- **Mac menu bar.** The Offload menu now has Check for Updates… and Settings… (⌘,). File has Back Up a Folder… (⌘O) and Eject Card (⌘E). View folds the sidebar (⌃⌘S) and jumps to Cards, Shoots, Card log and Cameras (⌘1–⌘4). Help has the patch notes and Report a Bug.
- **Shortcuts on Windows.** Ctrl+, opens Settings, Ctrl+B folds the sidebar, Ctrl+O backs up a folder, Ctrl+E ejects the card, and Ctrl+1 to Ctrl+4 switch screens.
- **Required updates.** When an update is marked as required, Offload asks you to install it before starting another backup. A backup that's running always finishes, and Offload keeps working while you're offline.

### Changed
- "Get test versions" is gone from Settings: every version is a beta for now, and beta copies always get beta updates.
- Offload refuses to start if its files have been changed.

### Improved
- **Settings has categories.** General, Backups, After each backup, Cloud copy, DaVinci Resolve, Lightroom Classic, Downloads, and Updates and feedback, listed down the left, instead of one long page. A dot marks Updates when a new version is waiting, and update notifications open that page.
- Alpha builds show what's in them (the notes not released yet) in What's new and at the top of the patch notes, instead of "Bug fixes and improvements".
- The video summary on a card breaks between items instead of in the middle of one.
- The notification after a backup says whether the card is safe to format, or why to keep it.
- Settings › Lightroom Classic now says to turn off Lightroom's own import dialog for memory cards, so Lightroom can't import and eject a card before Offload has backed it up.

### Fixed
- In Shoots, the Business heading was partly hidden under the first client.
- If the system wouldn't say anything about a card (maker, capacity, reader), "About this card" kept spinning. It now says no details were shared.
- Recorder audio that was on a camera card (a RØDE recording copied onto the Sony card, say) now goes into the recorder's bin in Resolve instead of the camera's.

## [0.3.0-beta.5] - 2026-12-04

### Added
- **More cinema cameras.** RED (KOMODO, KOMODO-X, V-RAPTOR), ARRI (ALEXA 35, 265, Mini LF, Mini, AMIRA), Sony VENICE and VENICE 2, Canon C500 II, C300 II, C200, C100 II and C50, Nikon ZR, Fujifilm GFX ETERNA 55, more Blackmagic (Pocket 6K and 6K G2, PYXIS 6K, URSA Cine 12K LF, URSA Mini Pro), Panasonic LUMIX S1 II, S1R II, S5, GH5 family, BS1H and BGH1, DJI Ronin 4D, Insta360, and Atomos and Blackmagic external recorders, plus more audio recorders (Sound Devices 833/888, Zoom H5studio, Tascam Portacapture X8, Deity PR-2, DJI Mic Mini).
- **Cinema RAW cards are recognised.** RED R3D, ARRIRAW (.ari/.arx), Nikon N-RAW (.nev) and Canon Cinema RAW Light (.crm) cards are backed up as footage and named by brand straight away.
- **Send to Lightroom.** Photos from a backup can go straight into Lightroom Classic through a small Offload plug-in (Settings › Lightroom Classic › Install). They're added where Offload put them, with no second copy, in a collection under Offload › Business › Client › shoot (or Offload › Personal), with JPEGs stacked under their raw and keywords for the shoot, client and camera that stay out of exports. Turn on Send photos to Lightroom after each backup, or use Send to Lightroom on a shoot. If Lightroom is closed, the photos are added the next time it opens.

### Improved
- **Send to Resolve puts clips in bins only.** No timeline is made unless you tick **Also make a Dailies timeline** in the Send to Resolve window (or turn it on in Settings). Clips are filed in Footage › Camera › Card and Audio › Recorder as before.
- **Choose how audio syncs each time you send:** timecode, waveform, timecode then waveform, or not at all. Synced audio is attached to each clip in its bin. Add the recorder's files right from the Send to Resolve window with **Add recorded audio…**: they're copied into the shoot and checked, then synced when you send.
- **Custom timeline resolution.** Type any size, alongside the usual presets and your footage's own format.
- Offload no longer changes the resolution or frame rate of a Resolve project it made earlier, even one that only has bins so far.

## [0.3.0-beta.4] - 2026-12-04

### Improved
- **Crash reports now reach the developer.** Earlier betas asked whether they could send crash reports but had nowhere to send them. If you said yes (or say yes in **Settings › Updates and feedback**), errors and crashes from this version on are reported, with paths and names removed as before, so they can be fixed quickly.
- Downloads, patch notes and bug reports now live at github.com/filibbus/Offload. Updates keep arriving on their own; nothing for you to do.

## [0.3.0-beta.3] - 2026-12-03

### Improved
- **Crash reports include the recent log.** If you've chosen to send crash reports, each one now carries the last few hundred lines of Offload's log, with paths and names removed like the report itself, so problems can be found and fixed without asking you for anything.

## [0.3.0-beta.2] - 2026-12-03

### Added
- **Crash reports and performance stats, if you want to help.** Offload asks once whether it may send a report when it hits an error or crashes. A separate switch shares anonymous numbers about each backup (file count, size, time, MB/s, verify and scan time, card type), so Offload can get faster on more kinds of cards and drives. Both are off until you say yes, and can be changed in **Settings › Updates and feedback**. File paths, client, shoot and card names are removed before anything is sent; your footage, settings and cloud keys never leave your computer.
- **Report a bug can include the recent log.** It's copied to the clipboard with paths and names removed, for you to paste into the bug report.
- **Back up from the menu bar.** Plug in a card and Offload's menu bar (or tray) popover opens with the card's new files, ready to back up into a new or existing shoot, without opening the main window. Turn it off in Settings if you'd rather it stayed shut.
- **See what's on a card before you back it up.** Offload reads each clip and photo: recording format (XAVC S, S-I, HS, ProRes…), resolution, frame rate, bit depth, log curve, length, vertical or horizontal, RAW or JPEG, camera, lens and date. The card shows a summary, and clicking any file shows its details.
- **Thumbnails** for clips and photos, from the camera's own previews where it made them. They're kept on this computer only; nothing is written to the card.
- **Send to Resolve window.** Before a new project is made, choose its name (filled in from the shoot), horizontal or vertical, the timeline resolution (your footage's own format is picked for you, with the usual Resolve presets) and the frame rate.
- **Search every backup.** Find any file you've backed up by name, shoot, client, camera, lens, format, 4K, 25p, S-Log3, vertical or RAW, with thumbnails, and show it in Finder or Explorer. Works without the drives connected.
- **Thumbnails on the Shoots list**, a strip per shoot.
- **Backup reports.** Each backup saves a PDF summary and a CSV with every file's SHA-256 checksum in the shoot's Reports folder, ready to hand to a client.
- **Proxies.** Turn on Make proxies and Offload makes 1080p ProRes 422 Proxy or H.264 copies of each clip in the background, from the backup, so the card can be ejected straight away. Resolve links them automatically when you send the shoot. Shoots already backed up can get proxies from the Shoots list.
- **Rename on backup (optional, off by default).** Name files from a pattern like {date}_{shoot}_{clip}. Files that belong to a clip, like Sony XML, follow its new name, and the card's folders stay as they are.
- **Cloud copy.** Upload a third copy to Backblaze B2, Wasabi, Cloudflare R2, Amazon S3 or any S3-compatible storage after each verified backup. The provider checks every upload, files already there are skipped, and the secret key is kept in the system keychain.
- **Already backed up elsewhere.** A card shows which shoots its files are already in before you copy anything.
- **LUTs are now optional and off by default.** Turn on Apply a LUT to log footage in Settings, or tick it in the Send to Resolve window.

### Improved
- The camera's own thumbnail files (Sony THMBNL, GoPro and DJI .THM) are no longer counted as photos or backed up. Offload still uses them to show thumbnails while the card is plugged in.
- If the backup drive fills up or is unplugged mid-backup, Offload stops straight away and says why, instead of failing every remaining file. Backing up the card again finishes into the same folder.
- If Offload's saved data is ever damaged, it's restored from the copy made at the last launch instead of the app failing to open.

### Fixed
- **Check for updates works in the installed app.** Earlier versions always answered "GitHub answered 404" and never found an update. If you're on 0.2.0 or earlier, download this version from the website once; after that Offload updates itself.
- Show in Finder only opens folders inside your backup destinations, and Eject only works on drives Offload shows as ejectable.
- Half-written files are removed when a file fails to copy.
- Beta versions now find newer betas on Check for updates, even with Get test versions turned off.

## [0.2.0-beta.2] - 2026-12-03

### Fixed
- On a Mac, a freshly downloaded Offload no longer says it is "damaged and can't be opened". The app is now properly signed, so macOS offers Open Anyway in Privacy & Security instead.

## [0.2.0-beta.1] - 2026-12-03

### Added
- **Automatic updates.** Offload checks GitHub for new versions every few hours. On Windows the update downloads in the background and installs when you click Restart to update. On a Mac the new version downloads, Offload checks it, swaps itself and reopens.
- **Patch notes.** See what's new before you update, and again right after. All past notes are in Settings › Updates and feedback.
- **Report a bug** from Settings or the patch notes. It opens a GitHub bug report with your Offload version and system filled in.
- **Test versions.** Turn on Get test versions in Settings to try beta builds early.
- **Downloads on GitHub** for Mac (Apple silicon and Intel) and Windows, built and published automatically.

### Fixed
- Check for updates no longer fails when many checks come from one internet connection, and says what's wrong when it can't reach GitHub.

## [0.1.0] - 2026-12-03

The first version.

### Added
- Card backup for Mac and Windows: every file copied and checked byte for byte, optionally to a second drive at the same time.
- Business and Personal shoots, organised into client and shoot folders, with a photo, video or both choice per card.
- Knows what's already backed up, so plugging a card in again only copies what's new.
- Camera library with automatic camera detection, and recorder detection for timecode mics (RØDE Wireless PRO, DJI Mic, Hollyland Lark, Deity, Tentacle, Zoom, Tascam and more).
- DaVinci Resolve: Send to Resolve builds a project with bins per camera and card, reel names, proxies, LUTs for log footage, audio synced by timecode or waveform, and a Dailies timeline. New projects take the footage's resolution and frame rate, and the Deliver page exports to the shoot's Exports folder.
- Per-shoot timecode choice and Add timecode audio for recorder files.
- Eject cards and drives from the sidebar and the menu bar / tray.
- Menu bar (Mac) and system tray (Windows) widget.

### Improved
- Keeps the computer awake during a backup.
- Checks every backup drive is plugged in before counting a file as backed up.
- Finishes a backup that was cut off by a crash or an unplugged card, into the same folder.
- Faster card reading: much less of each file is read to recognise it.

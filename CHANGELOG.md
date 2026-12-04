# Patch notes

Every version of Offload and what changed in it. The app shows these notes when an update is
available and again after it installs. Newest first.

How to write them: put changes under **Unreleased** as you go, grouped as Added, Improved and Fixed.
`npm run release -- patch` (or `minor`, or an exact version) turns them into the next version's notes.

## [Unreleased]

### Improved
- Settings › Lightroom Classic now says to turn off Lightroom's own import dialog for memory cards, so Lightroom can't import and eject a card before Offload has backed it up.

### Fixed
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

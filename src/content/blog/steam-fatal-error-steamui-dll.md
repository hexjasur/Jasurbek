---
title: "Fixing Steam's 'Failed to load steamui.dll' Fatal Error"
description: "Steam crashes on launch with 'Failed to load steamui.dll'. Here is what caused it, how I fixed it by keeping only three items in the Steam folder, and what to back up first."
pubDate: 2026-12-19
tags: ["steam", "windows", "troubleshooting", "gaming"]
---

Steam refused to start and showed this message:

```text
Steam - Fatal Error: Failed to load steamui.dll
```

![Error chain: Steam launch leads to a fatal error, which points to a broken update of steamui.dll](/images/blog/steam-fatal-error-steamui-dll/error-chain.svg)

`steamui.dll` is the library that draws Steam's interface. If it is missing or half-written, the client cannot start. The usual reason is an update that was interrupted or left the files in a mixed state. I did not dig into the exact update that broke it, so treat the cause as the most likely one, not a confirmed one.

## What I did

Reinstalling Steam from the installer would have been the textbook fix. I went another way: I cleared the Steam folder and left only the three items that hold my data and the launcher.

The folder is `C:\Program Files (x86)\Steam`. I kept:

1. `steamapps`: every downloaded game lives here.
2. `userdata`: account settings, local saves and screenshots.
3. `steam.exe`: the launcher.

Everything else went.

![Steam folder before and after: only steamapps, userdata and steam.exe remain](/images/blog/steam-fatal-error-steamui-dll/folder-before-after.svg)

## Why it worked

When I started `steam.exe` again, it found the missing files and downloaded them from Steam's servers. That included a fresh `steamui.dll`. The result:

- Games stayed installed, because `steamapps` was never touched.
- Saves and settings stayed, because `userdata` was never touched.
- The broken system files were replaced with clean ones.

![Recovery on launch: steam.exe downloads missing files, including a fresh steamui.dll, while games and user data are kept](/images/blog/steam-fatal-error-steamui-dll/launch-recovery.svg)

## Before you try this

Some game saves live outside `userdata`, and a few games keep their own config inside their install folder. Back up both before you delete anything:

- Copy `Steam\userdata` to another drive.
- Check the save location of any game that matters to you. Many keep saves under `Documents` or `AppData`.
- Close Steam fully from the system tray first. A running Steam can lock files.

If `steam.exe` itself is broken, this will not help. In that case, download the installer from the official Steam site and run it over the existing folder. It also keeps `steamapps` in place.

## Next time

I would check the simpler things before wiping anything: a restart, the antivirus quarantine list (it sometimes removes Steam DLLs), and whether a recent Windows update changed something. Wiping the folder worked here because it was quick and my data was safe. It is not the first thing I would try on a machine with unbacked saves.

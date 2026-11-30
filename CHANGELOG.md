# Changelog

All notable changes to Depthcut. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versions follow [SemVer](https://semver.org/).

## [Unreleased]

## [0.1.2-alpha.2] — 2026-11-30

### Export (update, 2026-12-01, same version)
- **Says why a GPU encoder is missing:** when the graphics card's own encoders (NVIDIA NVENC, AMD AMF or Intel Quick Sync) don't show up in the Video codec list, the Render window now says so with FFmpeg's reason, for example an NVIDIA driver older than the one FFmpeg needs (update the driver, then restart Depthcut). Before, they were dropped silently. Every failed encoder test is also written to the log (`%APPDATA%\Depthcut\logs`).

### Auto Montage (update, 2026-11-30, same version)
- **Kill scans about 4x faster:** clips are read several at a time (up to 4, fewer on smaller CPUs), and the Valorant HUD readers only bring the frames they look at (about 8 a second) off the GPU instead of all 60. 41 test clips went from 216 s to 56 s with the same 97 kills found. Set `DEPTHCUT_HUD_DECODE=cpu` to use the old path, or `DEPTHCUT_SCAN_WORKERS=N` to choose how many clips to read at once.
- **Remembers scanned clips:** running Auto Montage again on the same folder (another song, another length) reuses each clip's kills instead of reading it again: the 41-clip rerun took under a second. A clip is read afresh when it, its Medal bookmarks, the kill settings or the Depthcut version change. Clips that hit the read limit are not remembered.
- **Fixed: shots holding 8-15 s on nothing after the last kill** with Beat velocity on and a fast song. The search for the beat to cut on after a kill was narrower than one beat, so it often found none and fell back to the last beat before the clip ended. This also made a 40 s montage come out about 80 s long. Cuts now land on the first beat after the kill has had time to read.

### Beat Sync
- **One-click Beat Sync** (timeline toolbar, ♫ Beat Sync, and the Markers menu): lands every kill on a beat of the music in one undo step. If the timeline has no Beat markers yet, it analyses the song first; if it has no Kill markers, it scans the gameplay clips first, then syncs. Three modes: **Cut + ramp** (default) trims clip heads and tails onto beats at 1× speed, then speed-ramps any kill still off the beat. **Cut only** keeps every clip at 1×. **Ramp only** is the old Auto-Sync Kills to Beats. The music stays in place throughout.

### Auto Montage
- **Skip clips longer than 15 min / 30 min / 1 h / 1 h 30 min:** a new Auto Montage checkbox leaves out long recordings (whole matches, streams) before any reading starts, so a folder of short clips with a few VODs mixed in stays quick. Off by default; the summary says how many were skipped.
- **Clips with no kill in sight are skipped after 15 s:** if reading a clip's killfeed and kill banner finds no kill within 15 seconds, the clip is skipped, so one odd or very long clip can't stall the montage. A kill found in time lets the scan finish, and clips with Medal bookmarks are never cut short. The summary says how many clips were skipped this way. In tests, a blank 10-minute video is now skipped after 15 s (it took 24 s before, because its audio was decoded first), and real clips still find their kills in 3–7 s. Each scan also reads at least 2 minutes of footage before it may give up, so a slow PC can't drop a normal-length clip: on 41 Valorant clips without Medal bookmarks (33 with kills, 97 kills), squeezing the limit to 3 s and 2 s (like a PC 5–7× slower) used to lose 4 and 13 clips; it now loses none even at 1 s.
- **Kill banners read at 8 fps** with new nets trained on ~1,570 Medal clips (was 24). When the killfeed shows no own rows, the banner fallback now finds 64 of 69 benchmark kills with 3 false finds (was 60 and 5). Scanning a clip's banner takes about twice the decode work.
- **Long montages fill their length:** the moment cap now grows with the target length, so a 90 s montage is no longer cut off at about 45 s.
- **No more kills seen while spectating:** a kill seen after the player died (spectating a teammate; Medal bookmarks those too) is dropped when the clip is analysed. The death screen's red "KILLED BY" bar gives it away. In a 90 s test on 41 clips, 4 of 26 moments had been spectated kills.
- **Fewer, longer shots:** kills from one clip play as one continuous shot unless cutting the walk between them would skip 4 s or more. Beat velocity ramps the walk onto the beat instead.
- **Every kill gets its moment:** a segment cut short by a death, a menu or the next kill now holds at least about half a second after its last kill. A kill that can't get that hold is left out. A death now cuts just before the death screen, up to 1.2 s after the kill (was 0.45 s).
- **A strong ending at full length:** the closing moment must have room for its long final hold, so the montage no longer ends on a sub-second fragment. When the kills run out before the target length, lead-ins and holds grow up to 2× to fill it.
- **Medal kills on the right frame:** Medal bookmarks land on whole seconds (two kills can share one). In Valorant, kills with no gunshot near the bookmark now snap to their own killfeed row or kill banner.
- **2K / 3K / 4K labels everywhere:** every kill after the first in a streak counts up, whatever found it. Medal clips that call every kill "Kill" were showing "Kill Kill Kill".

## [0.1.2-alpha.1] — 2026-11-30 (hotfix)

### Help Improve Auto Montage (opt-in, off by default)
- **Help → Help Improve Auto Montage:** share small kill-banner crops (128×144 px) and kill labels from your montages to train the kill detector. Never full clips, audio, file names or the killfeed. Packages upload in the background after each Auto Montage, only while sharing is on.
- Turning it off removes any packages not yet sent. **Delete my data** removes everything stored for your install and makes a new install ID.
- The installer has an unticked option that only opens this window on first start; nothing is sent until you agree in the app.
- Privacy details: depthcut.com/privacy.html (EU storage, deleted after 2 years at the latest).

### Fixes
- Media grid tiles keep the audio-track suffix of a game-audio copy (e.g. "… (Game)") visible when the name is cut short, so the copies no longer look like duplicates of the clip.
- Auto Montage's 16:9 cut stays 1920×1080 when a 9:16 timeline is open (making a second montage right after the first boxed the wide cut into a tall frame).

## [0.1.2-alpha] — 2026-11-29

### Auto Montage (alpha, *File → Auto Montage*)
- **Clips + a song in, a montage out:** finds the kills, cuts on the song's drop and strong beats, pins each kill to a beat with velocity ramps, and builds both a 16:9 cut and a 9:16 cut with a beat-matched outro. Valorant only for now; a game filter picks the clips, or **Use Project Media** works from what's already imported.
- **Song drop finder:** picks a smart start for the song, with a waveform drop picker to choose it yourself. The montage fills the chosen length from the clips it used instead of stopping short.
- **Cleaner picks:** drops Medal double-saves of the same moment, avoids scoreboards and menus, folds round-end awards in, trims your own death, gives rare highlights a bonus and adds light hits on earlier kills of a streak. Reload jump-cuts tighten the gaps between kills.
- **Styles and transitions:** style vibes, whip and zoom transitions, a 9:16 kill zoom, and a **Feed Top + Square** 9:16 layout with a stacked killfeed card. The 9:16 cut can be opened as its own timeline.
- **Command line:** `--vertical` builds the 9:16 cut without opening the window.

### Kill detection
- **Three tiers, best first:** Medal bookmarks → the Valorant HUD (the killfeed's own-row colour first, then two tiny CNNs that watch the kill banner) → an opt-in by-ear guess. Everything runs locally.
- **Bench on 41 Medal Valorant clips (in-sample):** killfeed recall 0.986 / precision 0.958; kill banner alone 0.884 / 0.953.
- Auto Montage no longer cuts away before you see the kill: killfeed kills were snapped up to 0.7 s back to a gunshot (now 0.35 s at most), and every cut now holds at least about 0.75 s after its last kill.
- Close kills in the banner are split, an `Esc` menu re-popping the banner is ignored, and nearby snapshots stay distinct. *Known gap:* banner-only kills under ~0.5 s apart can still merge into one (the killfeed and Medal bookmarks split them).

### UI
- Clearer preset **Apply** labels and overwrite wording, a quick-start card in an empty project, and **Help → Report a Problem**.

### Fixes
- The preview no longer flickers to black while frames load (it holds the nearest cached frame).
- Playback no longer lags or drops to black at cuts: the next clip's decoder opens and seeks half a second before the cut, and a clip shown in two places at once (a transition inside one clip, a frozen killfeed row over its own clip) gets a decoder per place instead of one seeking back and forth.
- Audio loads before thumbnails, so a new project plays sound sooner.
- Game-audio copies of a project clip are named after their audio track instead of showing one name twice.

### Editions & licence
- Studio tools (scopes, colour management and node grading, masks, trackers and stabilization, multicam, auditions, FCPXML / EDL / OTIO / AAF, VST3 / CLAP, voiceover, transcript editing, stems export and the render queue) moved to a separate **Depthcut Pro** build, which isn't available yet. Local AI (captions, AI mattes, voice isolation, Auto Montage, kill detection) stays in Depthcut.
- The licence changed to proprietary freeware; see `LICENSE`.

### Removed
- AI Copilot.

### Website
- A post-download tips dialog, the code-signing goal, a `/packs` page, a muted Auto Montage preview loop and an FAQ.

## [0.1.1-alpha] — 2026-11-28

### Montage presets & velocity
- **Stackable per-category presets:** Clips now track one preset per `PresetCategory` (RSMB Motion Blur, Velocity Curves, Shake & Impact, CS2/Valorant CC & FX, Transitions) so applying multiple categories composes instead of clobbering earlier presets. Added coloured preset badges in the Presets panel and Inspector, per-category **Clear** and **Clear All Presets**, and automatic migration of older `.rcp` projects.
- **Beat-pinned velocity solver:** Added source-frame-to-beat velocity pins (`Linear`, `Fast-In / Slow Kill`, `Flow Snap`) that solve a continuous speed curve (`0.10×–8.00×`) hitting every pin within `< 1 ms`. Added **Pin Frame to Playhead / Nearest Beat** (`Shift+Alt+P`), **Auto-Sync Kill Markers to Beat Markers** (`Shift+Alt+S`), and draggable beat-snapping pin diamonds in the velocity lane.
- **Impact presets hit at the playhead:** Flash and shake impact presets now trigger at the playhead instead of timeline `0:00`.
- **Custom retime speed %:** The timeline Retime popup now accepts a custom speed percentage directly.
- **9:16 & Shorts improvements:** Title sizes follow the frame's short side so 9:16 titles fit cleanly, and **Gaming 9:16 Reframe** applies to every selected footage clip in one named undo step.

### Kill detection & Medal integration
- **Medal library kill badges & scan:** Reads kill events directly from Medal's local SQLite library (`%APPDATA%\Medal\medal-*.db`) read-only, draws timeline kill badges following trims and retimes, and prefers Medal's exact events in **Scan VOD for Kills** while keeping other clips' kill markers intact.
- **Rebuilt by-ear kill scanner:** Replaced the old transient detector with spectral gunfire + kill-chime detection (including Sheriff/Operator one-taps), chime-tail hysteresis (`15 dB` peak / `11 dB` ring), dense-tone spectral-purity rejection, `20 s` pre-roll / `2 s` post-roll context around trimmed clips, accurate mapping back through retimes/velocity curves, and visible-only streak numbering.

### Masking, track mattes & RGBA alpha
- **Clip-level layer masks (`VideoMask`):** Up to 8 stacked Rectangle, Ellipse, or Polygon/Bézier alpha masks per clip (`Add`, `Subtract`, `Intersect`) with keyframable Offset, Scale, Rotation, Feather, Expand, Opacity, split/shift/Paste-Attributes support, and interactive viewer drag/resize/rotate/feather handles.
- **Track Mattes & Behind Subject:** Neighbour-layer mattes (`Layer Below` or consumed `Layer Above`; `Alpha`, `Luma`, or `Subject (AI)`) plus a one-click **Behind Subject** button for placing titles, glow, or Adjustment grades behind an AI-matted foreground subject.
- **Native RGBA alpha pipeline:** Detects alpha in `pix_fmt` and WebM `alpha_mode=1`, decodes transparent PNG / WebM VP8-VP9 (`libvpx`) / ProRes 4444 to straight `Rgba8`, generates **ProRes 4444** proxies for alpha media, filters premultiplied across compositor/effects/blur/shake/motion-blur/frame-blend shaders (no dark edge fringing), and handles non-`Normal` blend modes cleanly over transparent canvases.

### Audio & export mastering
- **Multi-track audio picker:** Choose which audio track plays in multi-track OBS / Medal recordings (e.g., isolate clean game audio without Discord or mic).
- **Adjustable Underwater sweep length:** Set the low-pass muffle sweep duration so a build-up can span bars into a drop.
- **Always-on true-peak export limiter:** 4× oversampled BS.1770-4 look-ahead master limiter enforces `-1.5 dBTP` on AAC exports and `-0.3 dBTP` on PCM/FLAC exports even with loudness normalization off, warns when mixes clip `> 3 dB`, and adds **True-peak limiter** (Export Movie) and **Raw / Unlimited Master** for 32-bit float WAV (Export Audio).
- **Render overwrite protection:** Asks before overwriting an existing file and automatically advances to a fresh filename after each completed render.

### Timeline, markers & editing ergonomics
- **Markers follow their media:** Kill and beat markers stay attached to clips through edits, beat markers stay on music tracks rather than gameplay beneath them, and **Previous / Next Marker** navigation was added.
- **Project format from first clip:** Dropping the first clip automatically sets the timeline resolution and frame rate.
- **Editing & keyboard polish:** Final Cut-style transition placement; `Q` / `W` trim the clip under the playhead rather than a selection elsewhere; `Ctrl+Y` redoes alongside `Ctrl+Shift+Z`; timecode entry selects all and hands keyboard focus back on `Enter`; `Esc` leaving a text field no longer clears the selection; playhead pulls back cleanly when an edit shortens the timeline.

### Visual, reliability & UI polish
- **Valorant CC glow:** `Valorant Vibrant Clean CC` glow now uses Screen blend instead of additive, preventing ability VFX and skyboxes from blowing out to white.
- **Smoother transition blurs:** `WhipPan` (64 taps) and `ZoomPunch` (24 taps) use per-pixel interleaved gradient noise jitter to eliminate visible comb stepping.
- **Separate autosave per window:** Opening a second Depthcut window keeps its own autosave instead of overwriting the first.
- **UI & daily-driver fixes:** `Tracking Expand` title frame bounds, multi-clip Adjustment layer spanning, swallowed Preset Apply clicks, Paste Attributes starting empty and remembering the last selection (`paste_attributes.json`), `Esc` closing Render / Paste Attributes dialogs, untitled projects adopting their saved name (`Save As` updates it), Media Info showing an honest color row and **VFR** flag, Online Audio displaying real track titles instead of raw file IDs, Color preview buttons no longer mutating clip values, and AccessKit naming across combos, preset buttons, and Audio Track selection.
- **Website & docs:** Launched [depthcut.com](https://depthcut.com) (GitHub Pages) and added app screenshots to the README.

## [0.1.0-alpha] — 2026-11-27

First public build. Windows 10/11 x64 only; Linux is experimental (build from source); macOS is
not supported yet.

### NVIDIA and AMD GPUs
- Export and proxies use the hardware encoder of the GPU Depthcut renders on: **NVENC** on
  NVIDIA, **AMF** on AMD, **Quick Sync** on Intel. The other vendors' working encoders are still
  listed (for example on a laptop with two GPUs). Software x264 remains the fallback.
- NVENC exports use `-tune hq`, spatial AQ and a 20-frame lookahead. AV1 quality maps onto
  NVENC's 0–63 `-cq` scale and AMF's 0–255 QP scale. H.264 and AV1 on AMF also set the
  B-frame QP.
- Linux: CUDA (NVDEC) decode on NVIDIA, and VA-API decode on AMD without forcing Intel's
  `iHD` driver. Windows decoding stays on D3D11VA for every vendor.
- The GPU picker prefers any discrete GPU (NVIDIA, AMD or Intel Arc) over an integrated one.
- Tested on Windows 11 with a Ryzen 7 7800X3D + RTX 3080 and a Ryzen 7 5700X + RX 7800 XT, as
  well as the Ryzen 7 5800X + Arc A750 development machine. Linux CUDA / AMD VA-API decode is not
  hardware-tested yet. The start-up probe hides any encoder that fails.

### CPU cores on any processor
- The worker pool now comes from the real core topology instead of a fixed "12 workers, 4 free"
  rule. Whole fast cores are kept free for the UI, audio and GPU driver: 1 on 2–4-core CPUs, 2 on
  5–16, 3 on 17+. On Intel hybrid CPUs these are P-cores. The Ryzen 7 5800X keeps its old split
  (12 workers on CPUs 4–15).
- FFmpeg processes (decode, proxies, export, audio) run only on the worker CPUs. x264, x265,
  Whisper and ONNX thread counts follow the same budget.

### Name, welcome and alpha labels
- The app is now **Depthcut** (formerly Rust Cut Pro). On first launch the old
  `%APPDATA%\RustCutPro` and `%LOCALAPPDATA%\RustCutPro` folders are renamed to `Depthcut`, and
  saved API keys move to the `Depthcut` Credential Manager entry. The installer upgrades an old
  install in place and removes the old exe, shortcuts and file-association keys. `.rcp` project
  files and FCPXML metadata IDs are unchanged, so old projects open as before.
- A welcome window on first launch (and under *Help → Welcome & Support…*) explains who makes
  Depthcut, asks for support on [Ko-fi](https://ko-fi.com/moodidepth) to keep it free, and lists
  the alpha features.
- Unfinished features are labelled **(alpha)** in menus, panel titles and tooltips.
- Whisper word timestamps (DTW) are on by default on the GPU too.
- Keyboard and menu zoom (`Ctrl+=` / `Ctrl+-`) keeps the playhead in place instead of jumping
  to the start of the timeline.

### Editor
- Magnetic timeline: ripple insert/append/overwrite/connect, blade and blade all, ripple and lift
  delete, trim/slip/slide, compound clips, gaps, adjustment clips, markers, snapping, skimming.
- Undo/redo for every edit, with continuous drags merged into one step. Atomic 30-second autosave
  with crash recovery.
- Retime editor: 25–400 % presets, speed ramps, reverse, hold frames, frame blending and optical flow.
- Keyframe diamonds on every continuous inspector parameter, Bézier easing, animation lane.
- GPU effects, 14 blend modes, `.cube` LUTs, transitions, titles and lower thirds, all in WGSL.
- Several timelines per project, bins, keyword and smart collections, ratings, metadata, list view.
- Source viewer with In/Out marks, three-point edits, subclips and match frame; track targeting,
  lane overwrite/insert, Lift / Extract.
- Secondary storylines, Open in Timeline for compounds, Position tool, auditions, audio lanes by role.
- Multicam: audio / timecode sync, multicam clips, angle viewer, cut-and-switch.
- Motion: point / region / planar trackers, stabilization, scene-cut detection, Speed Warp, AI
  mattes *(alpha)*.
- Motion graphics: graph editor, Bézier roto masks, shapes, rolling credits, title templates.
- Text-based editing *(alpha)*: delete words, fillers and pauses in the transcript panel.

### Colour
- Colour management, stacked corrections (wheels, log wheels, curves), HSL qualifier, window and
  Bézier masks, node compositor graph.
- Grade copy/paste, Paste Attributes, node keyframes, stills gallery with shot match, HDR export.
- GPU scopes: waveform, parade, vectorscope, histogram.

### Interchange and delivery
- FCPXML 1.10 import/export, CMX 3600 EDL, OpenTimelineIO, AAF export *(alpha)*.
- `.rcp` project files open from the command line, or by double-click when the installer's file
  association is enabled.
- Render queue, In/Out export range, deinterlacing, subtitle tracks and WebVTT.

### Montage tools
- **Zoom Punch** (`Z`) and **Hard Zoom Punch** (`Shift+Z`) at the playhead.
- 16 built-in CS2 / Valorant presets (RSMB-style blur, scope pulse, impact shake, bullet-time ramp,
  flow sync, freeze-frame outline, colour looks).
- Beat detection, Sync to Beats (`Alt+S`), Scan VOD for kills / action peaks (`Shift+Alt+K`),
  Gaming 9:16 split-crop (`Alt+9`).
- Timeline Zoom to Fit is now `Ctrl+0`, because `Shift+Z` became Hard Zoom Punch.

### Audio
- Look-ahead auto-ducking: music and SFX duck before the voice starts. It is computed offline, so
  preview and export are identical.
- Bus mixer with submixes, automation and LUFS metering; parametric EQ, dynamics, restoration.
- VST3 and CLAP plug-in inserts *(alpha)*; neural voice isolation (DeepFilterNet 3) *(alpha)*;
  voiceover recording *(alpha)*; stem and audio-only export.
- Vocal Clarity, −14 LUFS normalize with a peak limiter, waveforms.
- Online CC0/CC-BY audio search (Openverse, Internet Archive) with preview, download and automatic
  credits file.

### Captions
- Offline Whisper auto-captions with Vulkan GPU acceleration, word-level highlight styles and
  `.srt` import/export.
- Captions follow the speech they belong to through ripple deletes, trims and reorders. Captions
  over deleted speech are removed.

### AI Editor Copilot (optional)
- Gemini, OpenAI-compatible or local Ollama.
- API keys are kept in **Windows Credential Manager**. A key found in an older plaintext
  `ai_config.toml` is moved there on first launch and removed from the file.
- The Gemini model picker lists the models your key can actually use. It also takes a custom model
  ID and an automatic fallback model for when the chosen one is overloaded (HTTP 429/503).
- **Test Live Connection** button in Settings.
- Video context is uploaded through the Gemini File API: a resumable upload, then waiting until
  the file is ACTIVE. The uploaded file is deleted afterwards.

### First run, packaging and diagnostics
- FFmpeg banner when FFmpeg is missing: **Download FFmpeg Automatically** (gyan.dev build,
  SHA-256 verified, installed per user) or **Locate Existing ffmpeg.exe…**.
- Portable zip and Inno Setup installer (Start menu, optional desktop icon, `.rcp` association,
  uninstaller). VC++ runtime included app-local.
- *Help → About* and *Help → Licenses & Notices…*: version, FFmpeg status, and every third-party
  license (generated from the real dependency graph).
- *Help → Show Log File*: current and previous session logs, with a crash marker detected at the
  next launch.
- Optional Discord Rich Presence. It is silent when Discord isn't running.

### Fixed (bug hunt, 2026-11-17)
- Save now marks the project clean and drops the stale autosave.
- A "Save changes?" prompt appears before New / Open / Demo / FCPXML import / drop, and on quit.
- A recovered autosave stays marked unsaved until you save it.
- Undoing back to the saved state counts as clean.
- Retimed clips: head/tail trims stop at the media bounds.
- Connected clips: a left-edge trim keeps the clip's end in place.

### Known limitations
- Builds are not code-signed yet, so SmartScreen warns on first run (*More info → Run anyway*).
- A GPU driver with Vulkan support is required (`vulkan-1.dll`).
- Features marked **(alpha)** are still in development: AI Copilot, Auto Captions and the
  transcript editor, AI mattes, voice isolation, voiceover recording, AAF export, and audio plug-ins
  (VST3/CLAP).
- Auto Captions on the GPU once dropped words that the CPU caught (2026-11-17, Arc A750). It no
  longer reproduces (re-tested 2026-11-27, CPU and GPU give identical transcripts), but it has
  only been checked on one GPU. If captions skip words, untick **Use GPU** in the Captions panel
  and run again.
- Quick Sync hardware encode/decode needs an Intel GPU. Others use software x264.
- Gemini model availability depends on your key and region. Use *Test Live Connection*.

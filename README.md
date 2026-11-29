# Depthcut

**A fast, free video editor for gaming montages and Shorts, running on your GPU.**

**[Download for Windows](https://github.com/moodidepth/depthcut/releases)** · **[depthcut.com](https://depthcut.com)** · **[Changelog](CHANGELOG.md)** · **[Report a problem](https://github.com/moodidepth/depthcut/issues)**

[![Latest release](https://img.shields.io/github/v/release/moodidepth/depthcut?include_prereleases&label=release)](https://github.com/moodidepth/depthcut/releases)
[![Windows 10/11 x64](https://img.shields.io/badge/Windows-10%2F11%20x64-0078D6)](https://github.com/moodidepth/depthcut/releases)
[![Support on Ko-fi](https://img.shields.io/badge/Support%20on-Ko--fi-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/moodidepth)

<a href="site/img/montage-916.mp4"><img src="site/img/montage-916.jpg" alt="A 9:16 Auto Montage made by Depthcut from Valorant clips and a song" width="260" align="right"></a>

### Auto Montage *(alpha)*

Drop in your clips and a song. Depthcut finds the kills, cuts on the drop and the strong beats, pins each kill to a beat with speed ramps, and builds a 16:9 cut and a 9:16 Short with a beat-matched outro. Everything runs on your PC.

- **Kill detection:** reads Medal's kill bookmarks, or watches the Valorant killfeed and kill banner itself.
- **9:16 layouts:** Feed Top + Square with a stacked killfeed card, kill zooms, and Center Fit with a blurred background.
- **Styles:** clean, aggressive and chill, with whip and zoom transitions. Pick the song's drop on its waveform.
- Valorant only for now. The example on the right (click it to play) is a real Auto Montage export.

<br clear="right">

### And a full editor to finish it in

- **Magnetic timeline:** ripple editing, connected and compound clips, blade, trim, slip and slide, keyframes on every parameter, unlimited undo.
- **Montage tools:** one-key Zoom Punch, beat velocity curves, 16 stackable CS2 and Valorant presets, impact shakes, optical-flow speed ramps.
- **Color and AI mattes:** color wheels, `.cube` LUTs, glow and halation, and Behind Subject titles from local AI mattes.
- **Audio that mixes itself:** music, game and SFX lanes, auto-ducking, a multi-track picker for Medal and OBS recordings, −14 LUFS normalize and a true-peak limiter.
- **Captions *(alpha)*:** offline Whisper speech-to-text on your GPU with word-by-word styles.
- **Hardware export:** AV1, HEVC and H.264 through NVIDIA NVENC, AMD AMF or Intel Quick Sync, with an x264 fallback.

Free, with no account, no subscription and no watermark.

## Screenshots

![Depthcut editor: media browser, viewer, inspector and magnetic timeline](site/img/editor.jpg)

| Color | Audio | Titles |
|---|---|---|
| ![Color inspector](site/img/color.jpg) | ![Audio inspector](site/img/audio.jpg) | ![Titles inspector](site/img/titles.jpg) |

<sub>Footage: *Tears of Steel* and *Sintel* by the Blender Foundation, licensed [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).</sub>

## Download & install (Windows 10/11, 64-bit)

1. Get **`Depthcut-v…-win64-setup.exe`** (installer) or **`Depthcut-v…-win64-portable.zip`** (unzip and run `depthcut.exe`) from **[Releases](https://github.com/moodidepth/depthcut/releases)**. Each release lists SHA-256 checksums in `SHA256SUMS.txt`.
2. **SmartScreen:** builds are not code-signed yet. If Windows shows *"Windows protected your PC"*, click **More info → Run anyway**.
3. **FFmpeg:** on first launch, click **Download FFmpeg Automatically** (~100 MB, SHA-256 verified) or point Depthcut to an existing `ffmpeg.exe`.

Needs a DirectX 12 GPU with a Vulkan 1.2 driver (every current NVIDIA, AMD and Intel driver has one). Features marked **(alpha)** in the app are still in development.

## Feedback

Found a bug or want a feature? Use **Help → Report a Problem** in the app, or open an issue on the **[Issues tracker](https://github.com/moodidepth/depthcut/issues)**.

Depthcut is made by Moodi Depth, one developer working with help from AI. If it's useful to you, please consider supporting it on [Ko-fi](https://ko-fi.com/moodidepth).

## License

Copyright © 2026 Moodi Depth. Depthcut is proprietary freeware. See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

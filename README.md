# SSTV Transmitter

Browser-based SSTV encoder. Converts images to audio signals played live through your speakers. Retro ham radio UI.

## Modes

Martin M1 / M2, Scottie S1 / S2, Robot 36

## Setup

```bash
bun install
bun run dev
```

## Usage

1. Drop an image (or click to browse)
2. Pick a mode
3. Hit TRANSMIT

Decode with any SSTV receiver (Robot36 on Android, MMSSTV on Windows, QSSTV on Linux).

## Tech Stack

React 19, Vite 8, Bun, Web Audio API, Canvas API

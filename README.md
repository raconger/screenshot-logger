# iOS Screenshot Logger

Automatically organize your iPhone screenshots into a dedicated folder with ISO-formatted filenames based on when the screenshot was taken.

## Overview

This project provides iOS automation solutions to:
- Automatically move screenshots to a dedicated folder
- Rename files using ISO 8601 date format (YYYY-MM-DD_HHmmss)
- Run automatically on a nightly basis
- Keep your Photos app organized

## Solutions

We provide two automation approaches:

### 1. iOS Shortcuts (Recommended)
The easiest solution using Apple's built-in Shortcuts app. See [iOS-Shortcuts-Guide.md](./docs/iOS-Shortcuts-Guide.md) for detailed setup instructions.

**Pros:**
- Native iOS solution
- No additional apps required
- Reliable automation triggers
- Easy to set up

**Cons:**
- Requires manual shortcut creation (no direct import)
- Limited to iOS Shortcuts capabilities

### 2. Scriptable App
A JavaScript-based solution using the free Scriptable app. See [scriptable-solution/README.md](./scriptable-solution/README.md) for details.

**Pros:**
- More powerful and customizable
- Can be shared as code
- Better error handling

**Cons:**
- Requires installing Scriptable app
- Slightly more complex setup

## Quick Start

For most users, we recommend starting with the **iOS Shortcuts** solution:

1. Open the Shortcuts app on your iPhone
2. Follow the guide in [docs/iOS-Shortcuts-Guide.md](./docs/iOS-Shortcuts-Guide.md)
3. Set up the nightly automation trigger
4. Done!

## Requirements

- iOS 14 or later (for Personal Automations)
- iCloud Drive enabled (for file storage)

## License

MIT License - Feel free to use and modify as needed.

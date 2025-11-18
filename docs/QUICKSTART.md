# Quick Start Guide

Get your iPhone screenshots organized in under 5 minutes!

## Choose Your Method

### Method 1: iOS Shortcuts (Easiest - No Extra Apps)

**5-Minute Setup:**

1. **Open Shortcuts app** (pre-installed on iPhone)

2. **Create new shortcut** with these actions:
   - Find Photos → Filter: Screenshots
   - Repeat with Each
   - Format Date → Custom: `yyyy-MM-dd_HHmmss`
   - Save File → iCloud Drive/Screenshots/

3. **Create automation**:
   - Automation tab → Time of Day → 3:00 AM Daily
   - Run your shortcut
   - Turn OFF "Ask Before Running"

✅ Done! Screenshots will auto-organize every night.

**Full details:** [iOS-Shortcuts-Guide.md](./iOS-Shortcuts-Guide.md)

### Method 2: Scriptable App (More Powerful)

**7-Minute Setup:**

1. **Install Scriptable** (free from App Store)

2. **Copy the script**:
   - Open Scriptable
   - Create new script
   - Copy code from `scriptable-solution/screenshot-logger.js`

3. **Create Shortcut to run it**:
   - Shortcuts app → New Shortcut
   - Add "Run Script" action → Select your script
   - Set up automation (same as Method 1)

✅ Done! More customizable and better logging.

**Full details:** [scriptable-solution/README.md](../scriptable-solution/README.md)

## What It Does

📸 **Before:**
```
Photos App
├── IMG_1234.PNG (screenshot from March 1)
├── IMG_1235.PNG (photo)
├── IMG_1236.PNG (screenshot from March 2)
└── IMG_1237.PNG (screenshot from March 2)
```

📁 **After (Every Night at 3 AM):**
```
Photos App
└── IMG_1235.PNG (photo)

iCloud Drive/Screenshots/
├── 2024-03-01_143022.png
├── 2024-03-02_091533.png
└── 2024-03-02_164408.png
```

## File Naming Format

Screenshots are renamed using **ISO 8601** format:

- Format: `YYYY-MM-DD_HHmmss.png`
- Example: `2024-03-15_143022.png`
  - Date: March 15, 2024
  - Time: 2:30:22 PM

**Benefits:**
- Chronological sorting automatically works
- Human-readable
- Universal date standard
- No filename conflicts

## Requirements

- ✅ iPhone with iOS 14 or later
- ✅ iCloud Drive enabled
- ✅ Shortcuts app (pre-installed)
- ✅ Optional: Scriptable app (for Method 2)

## First Time Setup

Before the automation runs for the first time:

1. Open **Files** app
2. Navigate to **iCloud Drive**
3. Create folder: **Screenshots**

The automation will save files here.

## Testing

Don't wait until 3 AM to test!

1. Take a test screenshot
2. Run the shortcut/script manually
3. Check **Files → iCloud Drive → Screenshots**
4. Verify the file is there with correct name format

## Common Questions

**Q: Will this use my iCloud storage?**
A: Yes, screenshots are moved to iCloud Drive. Check Settings → [Your Name] → iCloud → Manage Storage.

**Q: Can I keep screenshots in Photos too?**
A: Yes! Just remove/disable the "Delete Photos" action in the shortcut.

**Q: What if I'm not connected to WiFi?**
A: Files will sync when you connect to WiFi. The shortcut still works offline.

**Q: Can I change the time?**
A: Yes! Edit the automation and change the trigger time to any time you prefer.

**Q: Does this work on iPad?**
A: Yes! Same setup process works on iPad with iOS 14+.

## Troubleshooting

### Automation Doesn't Run
- ✅ Ensure "Ask Before Running" is OFF
- ✅ iPhone should be charging at scheduled time
- ✅ Low Power Mode can prevent automations

### Screenshots Not Found
- ✅ Verify you have screenshots in Photos
- ✅ Check the "Find Photos" filter is set to "Screenshots"

### Permission Errors
- ✅ Settings → Privacy → Photos → Shortcuts → Enable
- ✅ Settings → Privacy → Files and Folders → Shortcuts → Enable

## Next Steps

- 📖 Read the [full iOS Shortcuts guide](./iOS-Shortcuts-Guide.md) for detailed instructions
- 🔧 Try the [Scriptable solution](../scriptable-solution/README.md) for more power
- ⚙️ Customize the filename format or destination folder

## Get Help

- Check the detailed guides in the `/docs` folder
- Review the troubleshooting sections
- Test the shortcut manually before relying on automation

---

**Estimated setup time:** 5-7 minutes
**Maintenance required:** None
**Privacy:** Everything stays on your device and personal iCloud

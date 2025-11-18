# Scriptable Screenshot Logger Solution

This solution uses the free [Scriptable app](https://scriptable.app/) to organize screenshots with JavaScript-based automation.

## Why Use Scriptable?

**Pros:**
- More powerful and customizable than iOS Shortcuts
- Better error handling and logging
- Can be shared and version-controlled as code
- Easier to modify behavior

**Cons:**
- Requires installing an additional app (free)
- Slightly more setup steps

## Prerequisites

1. **Install Scriptable** from the App Store (free)
2. iOS 14 or later
3. iCloud Drive enabled

## Setup Instructions

### Step 1: Install the Script

1. Download or copy the contents of `screenshot-logger.js`
2. Open the **Scriptable** app
3. Tap **+** (top right) to create a new script
4. Paste the entire script code
5. Tap the script name at the top and rename it to: **Screenshot Logger**
6. Tap **Done**

### Step 2: Configure the Script (Optional)

At the top of the script, you'll find a `CONFIG` object you can customize:

```javascript
const CONFIG = {
  // Destination folder in iCloud Drive
  destinationFolder: "Screenshots",

  // Whether to delete screenshots from Photos after saving
  deleteAfterSaving: true,

  // Whether to show notifications
  showNotifications: true,
};
```

**Configuration Options:**

- `destinationFolder`: Name of the folder in iCloud Drive where screenshots will be saved
- `deleteAfterSaving`: Set to `false` to keep screenshots in Photos app (creates duplicates)
- `showNotifications`: Set to `false` to disable completion notifications

### Step 3: Test the Script

1. Take a test screenshot
2. Open the Scriptable app
3. Tap the **Screenshot Logger** script to run it
4. Check the iCloud Drive folder to verify the screenshot was saved

### Step 4: Set Up Nightly Automation

You have two options for automation:

#### Option A: iOS Shortcuts (Recommended)

1. Open the **Shortcuts** app
2. Create a new shortcut
3. Add action: **Run Script**
   - App: Scriptable
   - Script: Screenshot Logger
4. Follow the automation setup from [iOS-Shortcuts-Guide.md](../docs/iOS-Shortcuts-Guide.md) Part 2

#### Option B: Scriptable Automation

**Note:** Scriptable's automation features are more limited than iOS Shortcuts for time-based triggers.

1. In Scriptable, tap **Automation** tab
2. Tap **+** to create new automation
3. Configure as needed (options are limited)

**We recommend Option A** for reliable nightly execution.

## Usage

### Manual Run
1. Open Scriptable app
2. Tap the **Screenshot Logger** script

### From Shortcuts
1. Create a Shortcut with "Run Script" action
2. Select the Screenshot Logger script
3. Run the shortcut manually or via automation

### Home Screen Widget
1. Long press on home screen
2. Add Scriptable widget
3. Configure it to run Screenshot Logger
4. Tap widget to run the script

## File Naming

Screenshots are renamed using ISO 8601 format based on creation date:

- Format: `YYYY-MM-DD_HHmmss`
- Example: `2024-03-15_143022.png`

This format ensures:
- Chronological sorting
- Human-readable dates
- No filename conflicts
- International date standard

## Viewing Logs

Scriptable provides excellent logging:

1. Run the script in the Scriptable app
2. Tap the log icon (bottom of screen) to view execution logs
3. Logs show:
   - Number of screenshots found
   - Each file being processed
   - Success/error messages
   - Completion summary

## Troubleshooting

### Script Errors

**Check the logs:**
1. Run the script in Scriptable
2. Tap the log icon to see detailed error messages

**Common issues:**
- **"No screenshots found"**: No screenshots in Photos app, or photos aren't marked as screenshots
- **"Permission denied"**: Grant Scriptable access to Photos in iOS Settings
- **"Cannot write file"**: Check iCloud Drive is enabled and has available storage

### Photos Not Deleted

If `deleteAfterSaving: true` but photos remain:
- iOS may require additional permissions
- Check Settings → Privacy → Photos → Scriptable

### Files Not Saving

- Verify iCloud Drive is enabled in Settings
- Check available iCloud storage
- Ensure the destination folder name is valid (no special characters)

## Advanced Customization

### Change Date Format

Modify the `formatDateToISO` function:

```javascript
// Current format: 2024-03-15_143022
function formatDateToISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day}_${hours}${minutes}${seconds}`;
}

// Alternative: Date only (2024-03-15)
return `${year}-${month}-${day}`;

// Alternative: Compact (20240315_143022)
return `${year}${month}${day}_${hours}${minutes}${seconds}`;
```

### Add Subfolder Organization

Organize by year and month:

```javascript
// After line: const destPath = fm.documentsDirectory() + "/" + CONFIG.destinationFolder;

// Create year/month subfolder
const year = creationDate.getFullYear();
const month = String(creationDate.getMonth() + 1).padStart(2, '0');
const subfolderPath = `${destPath}/${year}/${month}`;

if (!fm.fileExists(subfolderPath)) {
  fm.createDirectory(subfolderPath, true);
}

const filePath = subfolderPath + "/" + newFilename;
```

### Filter by Date Range

Only process screenshots from the last 24 hours:

```javascript
// After: const screenshotPhotos = screenshots.filter(photo => photo.isScreenshot);

const oneDayAgo = new Date();
oneDayAgo.setDate(oneDayAgo.getDate() - 1);

const recentScreenshots = screenshotPhotos.filter(photo =>
  photo.creationDate >= oneDayAgo
);
```

## Comparison with iOS Shortcuts

| Feature | Scriptable | iOS Shortcuts |
|---------|-----------|---------------|
| Setup Complexity | Medium | Easy |
| Customization | High | Medium |
| Error Handling | Excellent | Basic |
| Logging | Detailed | Limited |
| Code Sharing | Easy | Difficult |
| Version Control | Yes | No |
| Additional Apps | Required | Not required |
| Automation Trigger | Via Shortcuts | Native |

## Privacy

- All processing happens locally on your device
- No data is sent to external servers
- Screenshots are stored in your personal iCloud Drive
- Scriptable is a privacy-focused app with no tracking

## Support

For issues with:
- **The script itself**: Check this repository's issues
- **Scriptable app**: Visit [scriptable.app](https://scriptable.app/)
- **iOS Shortcuts**: See [iOS-Shortcuts-Guide.md](../docs/iOS-Shortcuts-Guide.md)

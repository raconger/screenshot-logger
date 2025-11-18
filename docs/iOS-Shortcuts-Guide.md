# iOS Shortcuts Screenshot Logger Guide

This guide will walk you through creating an iOS Shortcut that automatically organizes your screenshots into a dedicated folder with ISO-formatted filenames.

## Prerequisites

- iOS 14 or later
- iCloud Drive enabled
- Shortcuts app (pre-installed on iOS)

## Part 1: Create the Screenshot Organization Shortcut

### Step 1: Open Shortcuts App
1. Open the **Shortcuts** app on your iPhone
2. Tap the **+** button (top right) to create a new shortcut

### Step 2: Add Actions

Follow these steps to add each action:

#### Action 1: Find Photos
1. Search for "Find Photos" and add it
2. Configure:
   - Filter: **Media Type** is **Screenshots**
   - Sort: **Creation Date** (Latest First)
   - Limit: Toggle OFF (we want all screenshots)

#### Action 2: Repeat with Each
1. Search for "Repeat with Each" and add it
2. This will loop through each screenshot

#### Action 3: Get Details of Photos (Inside the Repeat)
1. Search for "Get Details of Photos" and add it
2. Configure:
   - Input: **Repeat Item**
   - Detail: **Creation Date**

#### Action 4: Format Date (Inside the Repeat)
1. Search for "Format Date" and add it
2. Configure:
   - Date: **Details of Photos** (from previous step)
   - Format: **Custom**
   - Custom Format: `yyyy-MM-dd_HHmmss`
   - Example output: `2024-03-15_143022`

#### Action 5: Set Variable (Inside the Repeat)
1. Search for "Set Variable" and add it
2. Configure:
   - Variable Name: `NewFileName`
   - Value: **Formatted Date** (from previous step)

#### Action 6: Save File (Inside the Repeat)
1. Search for "Save File" and add it
2. Configure:
   - File: **Repeat Item**
   - Ask Where to Save: **OFF**
   - Destination Path: `iCloud Drive/Screenshots/`
   - Filename: **NewFileName** (the variable we created)
   - Overwrite if File Exists: **ON**

#### Action 7: Delete Photos (Inside the Repeat)
1. Search for "Delete Photos" and add it
2. Configure:
   - Photos: **Repeat Item**
   - This removes the screenshot from Photos after saving to folder
   - **Note:** Skip this step if you want to keep duplicates

#### Action 8: Show Notification (Outside/After the Repeat)
1. Search for "Show Notification" and add it
2. Configure:
   - Title: "Screenshots Organized"
   - Body: "Successfully processed screenshots"

### Step 3: Name Your Shortcut
1. Tap "Done"
2. Long press on the shortcut
3. Select "Rename"
4. Name it: **Organize Screenshots**

## Part 2: Set Up Nightly Automation

### Step 1: Create Personal Automation
1. In the Shortcuts app, tap the **Automation** tab (bottom)
2. Tap **+** (top right)
3. Select **Create Personal Automation**

### Step 2: Choose Time of Day Trigger
1. Select **Time of Day**
2. Configure:
   - Time: **3:00 AM** (or your preferred time)
   - Repeat: **Daily**
   - Tap **Next**

### Step 3: Add the Shortcut
1. Search for "Run Shortcut" and add it
2. Tap **Shortcut** and select **Organize Screenshots**
3. Tap **Next**

### Step 4: Configure Automation Settings
1. **IMPORTANT:** Turn OFF "Ask Before Running"
   - This allows it to run automatically without confirmation
2. Tap **Done**

## Part 3: First Folder Setup

Before the automation runs, you need to create the destination folder:

1. Open the **Files** app
2. Navigate to **iCloud Drive**
3. Create a new folder named **Screenshots**
4. This is where your organized screenshots will be saved

## Testing Your Shortcut

Before waiting for the nightly automation:

1. Take a test screenshot
2. Open the Shortcuts app
3. Tap the **Organize Screenshots** shortcut manually
4. Check **iCloud Drive/Screenshots/** to verify the file was saved with the correct name format

## Troubleshooting

### Shortcut Doesn't Run Automatically
- Check that "Ask Before Running" is OFF in the automation
- Ensure your iPhone is unlocked at the scheduled time (iOS limitation)
- Try setting the time to a few minutes from now to test

### Photos Not Found
- Verify the "Find Photos" filter is set to "Screenshots"
- Check that you have screenshots in your Photos app

### Files Not Saving
- Verify iCloud Drive is enabled in Settings
- Ensure the "Screenshots" folder exists in iCloud Drive
- Check available iCloud storage

### Permission Errors
- When the shortcut first runs, iOS may ask for permissions
- Allow access to Photos and Files when prompted

## Advanced Customization

### Change the Filename Format
In the "Format Date" action, modify the Custom Format:
- `yyyy-MM-dd_HHmmss` → `2024-03-15_143022`
- `yyyy-MM-dd` → `2024-03-15`
- `yyyyMMdd_HHmmss` → `20240315_143022`
- `yyyy/MM/dd_HHmmss` → `2024/03/15_143022`

### Save to Different Location
In the "Save File" action:
- Change Destination Path to any iCloud Drive folder
- Example: `iCloud Drive/Documents/Screenshots/`

### Keep Screenshots in Photos
Remove or disable the "Delete Photos" action to keep copies in both locations

### Add File Extension
After the "Set Variable" action:
1. Add "Combine Text" action
2. Combine: **NewFileName** and `.png`
3. Set this result as the new **NewFileName**

## Alternative: Manual Run Widget

Add a home screen widget for quick access:

1. Long press on your home screen
2. Tap **+** to add widget
3. Search for **Shortcuts**
4. Select the single shortcut widget size
5. Choose **Organize Screenshots**

Now you can run the shortcut with one tap from your home screen!

## Privacy Note

All processing happens locally on your device. No screenshots are uploaded to any external service. Files are stored in your personal iCloud Drive.

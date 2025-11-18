// Screenshot Logger for iOS
// This script organizes screenshots into a dedicated iCloud folder with ISO-formatted filenames
// Requires: Scriptable app (free on App Store)

// Configuration
const CONFIG = {
  // Destination folder in iCloud Drive
  destinationFolder: "Screenshots",

  // Whether to delete screenshots from Photos after saving
  deleteAfterSaving: true,

  // Whether to show notifications
  showNotifications: true,

  // Date format for filename (ISO 8601)
  // Format: YYYY-MM-DD_HHmmss
  dateFormat: {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }
};

// Main function
async function organizeScreenshots() {
  try {
    console.log("Starting screenshot organization...");

    // Get all screenshots
    const screenshots = await Photos.fromLibrary();
    const screenshotPhotos = screenshots.filter(photo => photo.isScreenshot);

    if (screenshotPhotos.length === 0) {
      console.log("No screenshots found");
      if (CONFIG.showNotifications) {
        showNotification("Screenshot Logger", "No screenshots to organize");
      }
      return;
    }

    console.log(`Found ${screenshotPhotos.length} screenshots`);

    // Get or create destination folder
    const fm = FileManager.iCloud();
    const destPath = fm.documentsDirectory() + "/" + CONFIG.destinationFolder;

    if (!fm.fileExists(destPath)) {
      console.log(`Creating folder: ${destPath}`);
      fm.createDirectory(destPath);
    }

    let successCount = 0;
    let errorCount = 0;

    // Process each screenshot
    for (let photo of screenshotPhotos) {
      try {
        // Get the photo data
        const photoData = await Photos.fromLibrary().then(photos => {
          const p = photos.find(p => p.filename === photo.filename);
          return p ? p : null;
        });

        if (!photoData) {
          console.log(`Could not load data for ${photo.filename}`);
          errorCount++;
          continue;
        }

        // Format the creation date as ISO format filename
        const creationDate = photo.creationDate;
        const isoFilename = formatDateToISO(creationDate);
        const extension = getFileExtension(photo.filename);
        const newFilename = `${isoFilename}${extension}`;

        // Save to iCloud Drive
        const filePath = destPath + "/" + newFilename;

        // Write the image to file
        const image = await photo.image;
        if (image) {
          fm.writeImage(filePath, image);
          console.log(`Saved: ${newFilename}`);
          successCount++;

          // Delete from Photos if configured
          if (CONFIG.deleteAfterSaving) {
            await Photos.remove([photo]);
            console.log(`Deleted from Photos: ${photo.filename}`);
          }
        } else {
          console.log(`Could not get image data for ${photo.filename}`);
          errorCount++;
        }

      } catch (error) {
        console.error(`Error processing ${photo.filename}: ${error.message}`);
        errorCount++;
      }
    }

    // Show completion notification
    const message = `Organized ${successCount} screenshot${successCount !== 1 ? 's' : ''}` +
                   (errorCount > 0 ? ` (${errorCount} error${errorCount !== 1 ? 's' : ''})` : '');

    console.log(message);

    if (CONFIG.showNotifications) {
      showNotification("Screenshot Logger Complete", message);
    }

  } catch (error) {
    console.error(`Fatal error: ${error.message}`);
    if (CONFIG.showNotifications) {
      showNotification("Screenshot Logger Error", error.message);
    }
  }
}

// Format date to ISO 8601 format: YYYY-MM-DD_HHmmss
function formatDateToISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day}_${hours}${minutes}${seconds}`;
}

// Get file extension from filename
function getFileExtension(filename) {
  const lastDot = filename.lastIndexOf('.');
  return lastDot !== -1 ? filename.substring(lastDot) : '.png';
}

// Show notification
function showNotification(title, body) {
  const notification = new Notification();
  notification.title = title;
  notification.body = body;
  notification.schedule();
}

// Run the script
await organizeScreenshots();

// If running in app, show completion
if (config.runsInApp) {
  Script.complete();
}

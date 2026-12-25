# TikTok Bulk Video Deleter

A browser console script that automatically deletes all videos from your TikTok Studio account.

![demo](demo.gif)

## How It Works

The script uses React's internal event system to interact with TikTok Studio's UI: opening the more-options menu on each video, clicking Delete, and confirming. It loops until no videos remain, with retry logic to handle TikTok's async re-renders between deletions.

## Usage

1. Log in to TikTok and go to **[TikTok Studio > Content](https://www.tiktok.com/tiktokstudio/content)**
2. Open your browser's Developer Tools (`F12`)
3. Click the **Console** tab
4. Read `delete.js` first, then copy its contents and paste into the console. Never paste code you have not read into a browser console: it runs with full access to your logged-in session. If the browser refuses the paste, type `allow pasting` in the console and paste again.
5. Press **Enter**

The script will log each deletion:
```
Deleted #1
Deleted #2
...
No more videos found. Done! Deleted 35 total.
```

## Notes

- **No installation required**: runs entirely in the browser console
- Tested on Chrome and Brave
- Pauses 2 seconds after each deletion, then waits up to 8 seconds for the next video's menu button before it stops
- If it stops early, just paste and run it again and it picks up where it left off
- The script does not scroll. It waits up to 8 seconds for the next video to appear and stops when none does. If videos were still loading, run it again

## Warning

This deletes every video on the account. TikTok keeps deleted posts for 30 days (Activity center > Recently deleted) and then removes them for good, and this script does not restore them. Make sure you have local copies of anything you want to keep before running this.

## License

GPL-3.0. See [LICENSE](LICENSE).

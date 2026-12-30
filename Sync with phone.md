---
type: guide
updated: 2026-12-30
tags: [home]
---
**On this computer it's automatic.** While Obsidian is open, the Git plugin saves and uploads every 10 minutes and downloads the phone's changes. The private copy is [on GitHub](https://github.com/melodymiller1998-droid/studio-supplies-vault).

On the phone, use the free app **GitSync**. The Git plugin's own author [advises against](https://github.com/Vinzent03/obsidian-git) using the plugin on phones.

## Android
- [ ] Install Obsidian and GitSync ([Play Store](https://play.google.com/store/apps/details?id=com.viscouspot.gitsync))
- [ ] In GitSync, sign in to GitHub and choose `studio-supplies-vault`
- [ ] Clone it into a new empty folder, such as `Documents/Studio Supplies`
- [ ] In Obsidian: **Open folder as vault**, and pick that folder
- [ ] Say yes to community plugins
- [ ] In GitSync, turn on sync when **Obsidian** opens and closes

## iPhone
- [ ] Install Obsidian and GitSync ([App Store](https://apps.apple.com/us/app/gitsync/id6744980427))
- [ ] In Obsidian, create a vault called `Studio Supplies`. Leave **iCloud off**
- [ ] In GitSync, sign in to GitHub and choose `studio-supplies-vault`
- [ ] Clone it into **On My iPhone > Obsidian > Studio Supplies**. If it says the folder isn't empty, let it replace what's there: the new vault holds nothing you need
- [ ] Reopen Obsidian and say yes to community plugins
- [ ] In the Shortcuts app, add an automation: when Obsidian opens or closes, run GitSync's sync. Timed background sync is a paid extra

Menu names may differ a little. I couldn't test on a phone.

## Avoid clashes
- Let one device finish syncing before you edit on the other.
- **Don't** install the Git plugin on the phone. It would fight with GitSync.
- Don't put this folder in iCloud, Dropbox or Google Drive too.
- Claudian and its chats stay on the computer. They are never uploaded.

## Notes

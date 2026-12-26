---
description: The Newses sidebar and special feeds, saving pages to read later, the article list and its options, reading articles, search, full text, the archive, appearance, and offline reading in the browser.
---

# Reading

## The sidebar

From the top:
- "Add": "Subscribe to a feed" ([Feeds](./feeds)), "Save a page" ([Saved pages](#saved-pages)), or "Publish a page" ([Sharing](./sharing#publish-a-page)). Servers older than Newses' saved pages show "Subscribe" instead.
- The special feeds, with their unread counts:

  | Feed | Shows |
  |---|---|
  | "All articles" | Every article, except from feeds set to "Hide from All articles" |
  | "Fresh" | Unread articles newer than "Fresh articles are newer than" in Settings > Preferences (24 hours unless you change it) |
  | "Starred" | Articles you starred; the count is of unread ones |
  | "Saved" | Pages you [saved to read later](#saved-pages); the count is of unread ones |
  | "Published" | Articles in your [published feed](./sharing); the count is of unread ones |
  | "Kept" | Articles you kept (starred, published, saved, noted, labelled, or shared) that are in none of your feeds: from feeds you unsubscribed from, and pages you saved or published; no count |
  | "Recently read" | Articles you read in the last 7 days |

- Your [labels](./organising#labels), each a feed of its articles, once you have one.
- "Tags", which opens a list of your [tags](./organising#tags).
- "Feeds": your categories and feeds. A category shows the articles of its feeds and subcategories. Drag feeds and categories to move them.

A feed's icons mark it "Paused", "Hidden from All articles", or "Stopped" after repeated errors. "Settings" and "Sign out" are at the bottom.

## Saved pages

"Save a page" keeps any web page, from a site you follow or not, to read later under "Saved". Only you see it, unless you tick "Also publish it" to add it to your [published feed](./sharing#published-feed) too. Newses reads the page's title and article for you; leave "Title" empty to use the page's own. A "Note" is kept on the page like any [note](./organising#notes). A page Newses cannot read is saved all the same, titled with its address.

Other ways to save a page:
- `a s` opens "Save a page".
- Paste a web address anywhere in Newses outside a text box, or drag a link from another app or tab onto Newses, then choose "Save to read later".
- The "Save to Newses" [bookmarklet](./sharing#bookmarklets) saves the page you are on, with the text you selected as its note.
- On Android, and from an installed web app, share a link to Newses and choose "Save to read later".

A saved page arrives unread and also shows in "All articles" and search (`saved:true`). Saving the same address again brings it back unread at the top. "Remove from Saved" on the page takes it out of "Saved" and marks it read; it is then cleaned up like other old articles. Saved pages are never deleted while saved, and the apps keep them for reading offline.

## The article list

The toolbar above the list:

| Control | Does |
|---|---|
| "Search" | Searches the open feed's titles, text, and your notes, best matches first; see [Search](#search) |
| "Show" | "Unread, or all when none" (default), "All articles", or "Unread only" |
| "Sort" | "Newest first" (default), "Oldest first", "By title", or "By score" (highest first, then newest); searches with words are by relevance |
| Layout | "Three panes" (list and article side by side) or "Combined (expanded articles)" |
| "Mark as read" | Catches up on the open feed: "All articles", or those "Older than one day", "Older than 7 days", or "Older than 14 days" |
| "Update now" | Asks the server to check the feed now |
| "Browse archive" | Past articles of the feed or of All articles (below) |
| "Show as feed" | An RSS address of the open feed, category, label, or special feed for other feed readers; see [Generated feeds](./sharing#generated-feeds) |
| "Edit feed" | The open feed's [options](./feeds#feed-options) |

On narrow screens, the less used ones move into "More actions", and the list and article show one at a time.

On a touch screen, pulling the list down from its top reloads it from the server, as `r` does on a keyboard; unlike "Update now", it doesn't check the feeds.

Settings > Preferences sets the defaults for "Show", "Sort", and the layout, and:
- "Show a preview of each article in the list" (on).
- "In the combined layout, mark articles read as they scroll past" (off).
- "Hide feeds without unread articles" (off).
- "Ask before marking many articles read" (on).

## Search

Words find the articles with all of them in the title, the text, or your note, whatever their accents: `cafe` finds "café". In articles in a language with a stemmer, such as English, Spanish, Italian, or German, words find their other forms too: `song` finds "songs", `cancion` finds "canciones". Words are matched in the languages of your feeds and of Newses. Notes and the archive's older articles match accents only, not other forms. Operators narrow a search, alone or with words:

| Write | Finds |
|---|---|
| `"two words"` | The words together |
| `cake OR pie` | Either word |
| `-word` | Articles without the word |
| `title:text`, `author:text`, `note:text` | Articles whose title, author, or note contains the text |
| `tag:name`, `label:name` | Articles with that tag or label; quote names with spaces: `label:"Read later"` |
| `note:true`, `note:false` | Articles with a note, or without one |
| `unread:true`, `star:true`, `pub:true`, `saved:true` | Unread, starred, published, or saved articles; `false` for the others |
| `@2024-05-01`, `@today`, `@yesterday`, `@-3days`, `@-2weeks` | Articles of that day, in your time zone |

A `-` before an operator turns it round: `-tag:recipes` finds the articles without that tag. Operators are in English in every language. A search of operators alone lists the newest first. They are Tiny Tiny RSS's operators, so its [apps](./clients) can use them too, with days in UTC.

Without a connection, search covers the articles on the device. In [the archive](#the-archive), past articles have no stars, notes, tags, labels, or unread state, so operators asking for them find nothing.

## Articles

Opening an article marks it read; marking it unread again keeps it unread. Its buttons:

| Button | Does |
|---|---|
| "Star" | Keeps it in Starred |
| "Publish" | Adds it to your [published feed](./sharing#published-feed) |
| "Remove from Saved" | On a [saved page](#saved-pages): takes it out of Saved and marks it read |
| "Mark read" / "Mark unread" | |
| "Labels", "Tags", "Add note", "Set score" | See [Labels, tags, notes, and scores](./organising) |
| "Share" | Makes a [public link](./sharing#share-links) to it |
| "Full text" | Shows the article from its web page (below) |
| "Open original" | Opens the article's web page |
| "Comments" | Opens the article's comments, when its feed links to them, as Hacker News does; left out when the article is itself the discussion |

Starred, published, saved, noted, labelled, and shared articles are never deleted when old articles are cleaned up.

### Full text

Feeds that send only a summary can show the whole article: "Full text" fetches the article's web page and shows its text. Press it again to go back to the feed's version. To get full text for every new article of a feed, turn on "Full text" in its [options](./feeds#feed-options).

### Images

"Load article images through this server, so image hosts cannot see your address", in Settings > Preferences, fetches images through your Newses server instead of from your browser. It is off unless you turn it on.

### Article text

Settings > Preferences > "Article text" sets the font, line width ("Narrow" to "Full width"), and text size of articles.

## The archive

Old articles are deleted after a time the server sets, unless starred, published, saved, noted, labelled, or shared. Servers that keep an archive move them there instead: "Browse archive" lists and searches them, and starring, publishing, labelling, or noting one brings it back to its feed. With a search open, "Search the archive" repeats it over the archive.

## Appearance

Settings > Appearance:
- "Mode": "Follow system" (default), "Light", or "Dark".
- "Theme": the built-in "Original", "Terminal", "Sketch", "Catppuccin", "Solarized", "Amber monitor", "E-ink", "Synthwave", "Gruvbox", "Noir", and "Saul", your own, and those others on the server have published.
- "Adjust this theme": colours, fonts, interface text size, corners, spacing, borders, shadows, and effects, saved as you go. "Save as new theme" keeps them as your own theme, which you can export, import, and publish to everyone on the server.

## Language

Newses is available in English, Spanish, Italian, and German. Choose in Settings > Preferences > Language, where each language is listed by its own name. "System default" follows your browser or device: a regional variant such as Mexican Spanish shows Spanish, and a language Newses doesn't have shows English.

Your choice follows your account to your other devices. Sign-in screens use the last language shown on that device. In the desktop app, the tray and menus follow it too.

Articles stay in the language they were written in, and read right to left when their text does.

## Offline in the browser

Settings > Offline > "Keep articles on this device to read without a connection" keeps unread, starred, and saved articles, and those read in the last 7 days, in the browser for reading without a connection. What you read, star, label, or note offline is sent when the connection is back. The [desktop and Android apps](./apps#offline-reading) always do this.

Safari deletes kept articles after 7 days without a visit; adding Newses to the Home Screen keeps them.

## Notifications in the browser

Settings > Account > "Notifications" > "Notify me about new entries on this device" shows one notification with the running total of new articles, at most every 30 minutes, also while Newses is closed; clicking it opens the feed or category. It is set per browser and per account, and the browser asks to allow notifications first. It needs Newses over HTTPS. On iPhone and iPad, add Newses to the Home Screen, open it from there, and turn it on there.

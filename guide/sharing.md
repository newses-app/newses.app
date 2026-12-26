---
description: Share Newses articles through a public published feed, feeds of any feed, category, or label, public links, and email, publish any web page, and use the bookmarklets to save, publish, or subscribe.
---

# Sharing

Everything here but email is in Settings > Sharing.

## Published feed

Articles you publish ("Publish" on an article, or `S`) go into an RSS feed anyone with its address can subscribe to: your 50 newest published articles. "Feed address" shows it to copy; "Change address" makes a new one, and the old one stops working.

For websites and apps that show the feed, each article also has these, in generated feeds too:

| Element | Holds |
|---|---|
| `<source url="…">` | The name of the article's feed, as you named it, and the address of the feed's site; never the feed's own address, which can be private. Left out when the feed has no name or site |
| `<comments>` | The address of the article's comments, when its feed gives one |

### Publish a page

"Publish a page", here or in the sidebar's "Add" menu, adds any web page to your published feed, whether or not you follow its site. Leave "Title" or "Text" empty to take them from the page. Publishing the same address again updates it. To keep a page for yourself instead, [save it](./reading#saved-pages).

### Bookmarklets

Drag "Save to Newses", "Publish in Newses", or "Subscribe in Newses" to your browser's bookmarks bar. On any page, they open Newses ready to save that page to read later, publish it (with any text you selected, as the note when saving), or subscribe to its feed; nothing happens until you confirm.

[TTRSS apps](./clients) can share pages to your published feed too, and on Android, sharing a link to the Newses app offers to save, publish, or subscribe to it.

## Generated feeds

"Show as feed" in the reader's toolbar (in "More actions" on a narrow screen) gives a feed, category, label, Uncategorised, All articles, Fresh, Starred, or Recently read its own RSS address, for following those articles in another feed reader without signing in. "Create address" makes it; "Change address" makes a new one, and the old one stops working; "Stop sharing" ends it. While a search is open, "Only articles this search finds" adds it to the address.

A generated feed lists the newest 50 articles of what it follows, and reading it marks nothing read. Articles from feeds that need a login are always left out, and such a feed has no "Show as feed". Deleting a category or label, or unsubscribing from a feed, ends its generated feed.

The address takes these settings, which you can add yourself:

| Setting | Does |
|---|---|
| `q=` | Only the articles a [search](./reading#search) finds |
| `view=unread` | Only unread articles |
| `limit=` | How many articles, up to 200 |

"Generated feeds" in Settings > Sharing lists them to copy, open, change, or stop; "Stop all" ends every one, and your published feed keeps its address.

## Share links

"Share" on an article creates a public link to it that anyone can open without signing in. It shows the article's title, feed, author, date, and content, with links to the original and, when its feed gives them, the comments; never your notes, labels, tags, or score. The link keeps working after the feed drops the article, until you choose "Stop sharing".

"Shared articles" lists every article you share, to open or stop sharing.

Shared pages ask search engines not to index them.

A shared page's own text, such as its date and its link to the original, is in the language of the visitor's browser when Newses has it, else your language, else English. The article stays as it was written. Your published feed's title and description are in your language.

## Email an article

"Email" on an article (or `a m`) offers two ways. "Send from Newses" sends it from your server to up to 5 addresses, with an optional note: the whole article, or a link with the start of the article. The mail comes from the server's address, names you as the sender, and replies go to your email address, so it needs an address you confirmed in Settings > Account ([Email address](./account#email-address)) and a server that can send email. With "Load article images through this server" on ([Images](./reading#images)), the article's images load through your Newses server. The mail's own text is in your language.

"Share from this device", in the same dialog, needs neither: it hands the article's title and web address to your device, along with its public link if you made one, and you pick who gets it there. In a browser that has a share sheet, and in the Android app, the share sheet opens; otherwise, and in the desktop app, a new mail opens in your mail app. An article without a web address needs a public link first. The dialog opens on the choice you made last on that device.

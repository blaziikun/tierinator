# Features

Everything Tierinator can do, grouped by what you're trying to get done. Lists of anything, Pokémon lists among them;
a Pokémon list can also be copied to [PokeRank](https://pokerank.sayel.dev), the Pokémon app, from the list menu.

**Contents**

- [Starting a list](#starting-a-list)
- [Adding items](#adding-items)
- [Items, tags and variants](#items-tags-and-variants)
- [Ranking](#ranking)
- [Ranking together and live](#ranking-together-and-live)
- [Tiers and charts](#tiers-and-charts)
- [Finding and stats](#finding-and-stats)
- [Pokémon pack](#pokémon-pack)
- [Focus and the grid](#focus-and-the-grid)
- [Studio](#studio)
- [Other packs and the pack builder](#other-packs-and-the-pack-builder)
- [Looks and layout](#looks-and-layout)
- [Saving, sharing and exporting](#saving-sharing-and-exporting)
- [Keyboard](#keyboard)
- [Phones and tablets](#phones-and-tablets)
- [Installing and offline](#installing-and-offline)
- [Accessibility](#accessibility)
- [Privacy and safety](#privacy-and-safety)
- [Limits](#limits)

---

## Starting a list

The **list menu** (the open list's name, top left, or <kbd>L</kbd>) is about which list: your lists, new ones, this one
(rename, duplicate, one at a time, delete) and packs. **File** is about this list's files and the outside world: save,
load, share, export, back up, and what's kept where (About & privacy).

| Feature | What it does | Where |
| --- | --- | --- |
| Start screen | "Make a tier list", then four ways in: your own things, templates, the Pokémon pack, or a saved file. The empty board shows faintly behind it. | Shown on first visit; **Start with an empty list** skips it |
| New list | An empty list with the default tiers (SS to U), or your own default tiers if you've saved some. | List menu → **New list** |
| New Pokémon list | A list of every Pokémon and form; the pack loads from the site the first time. | List menu → **New Pokémon list**, the start screen, or the Pokémon card in Templates |
| Copy to PokeRank | Opens the open Pokémon list in PokeRank as a preview, to keep there. It travels in a link, like a share link; your own uploaded pictures don't, so it says to use a list file for those. The list here stays as it is. | List menu → **Copy to PokeRank…** (Pokémon lists) |
| New alignment chart | Nine cells from lawful good to chaotic evil, three across. | List menu → **New alignment chart** |
| Template gallery | Ready-made lists (planets, dog breeds, flags and more), found by search or category. | Start screen → **Browse templates**; List menu → **New list from a template…** |
| Template pictures | Opening a template fetches each item's freely licensed Wikipedia picture; the rest get text tiles. The lookup can be cancelled. | Template gallery |
| Template tiers | A template can bring its own tier names in place of the usual ones. | Template gallery |
| Template pages | Every template has its own page with its items, for search engines and for sharing. | `/t/` and `/t/<id>/` on the site |
| Template links | A link that opens the app straight into a template. | `/?template=<id>`; **Rank these** on a template page |
| Suggest a template | A form for proposing a new template, reviewed before it's added. | Template gallery → **Suggest a template**; `/t/` |
| List from a pack | Starts a list with every item of an installed pack. A pack whose rows name Wikipedia pages and carry no pictures gets each page's free lead picture and its credit as the list is made; a pack that says `variants: "combined"` starts with each family as one entry; a pack that says `photos: "inaturalist"` gets each living thing's photos from iNaturalist instead (its community's chosen photo first, up to seven more and the Wikipedia picture as choices, each credited), keeping the Wikipedia picture where iNaturalist has none. | List menu → Packs → **New list** |
| Switch lists | Every list, newest change first, with how many are ranked. | List menu, or <kbd>L</kbd> |
| Rename | Changes the open list's name, which is also what the browser tab shows. | List menu → **Rename** |
| Duplicate | An exact copy of the open list. | List menu → **Duplicate** |
| Duplicate, unranked | Same items, pictures and style, with everything back in the pool. | List menu → **Duplicate, unranked** |
| Delete list | Removes the open list after asking. | List menu → **Delete list** |
| Opens one at a time | A new list with things in it (a template, the Pokémon pack) opens on its first item, large, with the tiers beside it. **Show everything** goes to the whole board. Leaving without ranking anything turns this off; the box in One at a time's window turns it back on. | Automatic for new lists; More → **One at a time** |
| First hint | One line above the pool says how to rank (drag, or click and press a number; hold and drag on a phone). It goes once something is ranked. | Automatic, first visit |
| Tips | The longer list of what's where. | ⌨ window → **show the welcome tips** |

## Adding items

| Feature | What it does | Where |
| --- | --- | --- |
| Upload pictures | One item per picture; file names become item names. | **Add items** → Upload, or <kbd>A</kbd> |
| Paste or drop on the board | Pictures pasted or dropped onto the tier list become items. | <kbd>Ctrl/⌘ V</kbd>, or drag files in |
| Type a list | One name per line, added as text tiles. | Add items → Type a list → **Add as text tiles** |
| Find a picture for each | Each typed name gets the first picture from the chosen web source; its other results become choices. | Add items → Type a list → **Find a picture for each** |
| Open a CSV | Reads Name, Tier, Position and Picture columns; names already on the list are moved, not added twice. | Add items → Type a list → **Open a CSV file…** |
| Search the web | Searches Wikipedia, anime, manga, characters, TV shows, films, albums, songs, apps, books, or countries and flags. | Add items → **Search the web** |
| Merged anime results | Anime, manga and character searches ask AniList, MyAnimeList and Kitsu at once and join matches. | Add items → Search the web |
| Pick results | Click results to choose them, or select all, then add. | **Select all**, **Add selected** |
| From a wiki | Every page of a wiki category or list page becomes an item with its lead picture. | Add items → **From a wiki** |
| Wiki options | Sub-categories one to three levels deep, tags by category, brackets dropped from names, same-name pages combined. | Add items → From a wiki |
| Wiki result filter | Filter loaded pages by name and select or clear what's shown. | **Select shown**, **Clear shown** |
| Image links | One picture link per line, optionally with a name before it. | Add items → **Image links** |
| Copy fallback | A site that blocks copies is asked through an image service; failing that, the picture shows straight from the web. | Automatic |
| Text tiles | Items with no picture show their name as a tile. | Automatic, or item editor → **Text tile** |
| Picture credits | Wikipedia and Wikimedia pictures keep their author and licence, linked to the picture's page. | Item editor, under the picture |
| Credits window | Every credited picture in the open list, to copy when you share an export. | About & privacy → **this list's picture credits** |

## Items, tags and variants

| Feature | What it does | Where |
| --- | --- | --- |
| Item editor | Rename an item, change its picture, tag it, note it, group it or delete it. | Right-click (long-press) one of your items |
| Step through items | Moves the editor to the previous or next item. | ‹ ›, or <kbd>←</kbd> <kbd>→</kbd> |
| Replace picture | Upload a file, paste a picture, or paste a picture link and press Enter. | Item editor → **Replace image**, <kbd>Ctrl/⌘ V</kbd> |
| Picture choices | Every picture the item could show, as cards to click. | Item editor |
| More from its wiki page | Finds more pictures on the item's wiki page (automatic when it has none). | Item editor → **More from its wiki page** |
| Notes | A note of up to 300 characters, shown on hover and optionally in exports. | Item editor; quick picker |
| Tags | Your own labels on items, with suggestions from tags already used. | Item editor or quick picker → **+ tag** |
| Tag the selection | Tap a tag to add it to every selected item (tap again to remove), or type a new one. | Selection bar → **Tag** |
| Tag dots | Up to four coloured dots on each tile, in a pack's own colours when it has them. | **Tags** above the pool; Style → Sprite labels |
| Tag filter | Shows only items with one tag, grouped by a pack's categories. | Tag menu above the pool (once tags exist) |
| Group as variants | Selected items become one character's variants, kept separate or combined into one entry. | Selection bar → **Group** |
| Variants menu | Every family, with a filter, a separate or combined switch and ungroup. | **Variants ▾** above the pool |
| Combine all, split all | Switches every family at once. | Variants ▾ |
| Find by name | Groups names like "Four Arms (Omniverse)" with "Four Arms". | Variants ▾ → **Find by name…** |
| Find duplicates | Groups items with the same name as variants. | Studio → **Find duplicates** |
| New variant | Adds another version of the item as its own entry. | Item editor → **New variant** |
| Family controls | Make a variant the main item, take it out, combine or split, open the main item. | Item editor |
| Variant badge | A combined entry's tile shows how many variants it holds. | On the tile |
| Delete item | Removes one of your items at once. **Undo** in the message (or <kbd>Ctrl/⌘ Z</kbd>) brings it back exactly: pictures and picture choices, tags, note, variants, credit and its place. | Item editor → **Delete item** |
| Delete the selection | The same for several of your own items at once ("Deleted 3 items", with Undo). Pack items such as Pokémon can't be deleted. | Selection bar → **Delete** |

## Ranking

| Feature | What it does | Where |
| --- | --- | --- |
| Drag and drop | Drag a tile, or the whole selection, to a place in a tier or back to the pool. The picture itself travels with the pointer and settles where it lands. | Tier list |
| Auto-scroll | Dragging near the top or bottom edge scrolls to faraway tiers. | While dragging |
| Click to select | Click to select, Shift-click for a range, Ctrl/⌘-click to add from another area. | Tier list |
| Box select | Drag on empty space to select every tile inside the box. | Tier list |
| Select visible | Selects everything the pool shows now. | **Select visible** above the pool |
| Send to a tier | Click a tier's label, or press its number, to move the selection there. | Tier label, or <kbd>1</kbd>–<kbd>9</kbd> |
| Rank from a search | With a search in the pool, click a match and press a number: it's ranked and the next match is selected, so a whole search can be ranked with number keys alone. | Pool search, then <kbd>1</kbd>–<kbd>9</kbd> |
| Move from the item window | An item's window shows which tier it's in and moves it with one press. | Right-click an item of your own |
| Back to the pool | Sends the selection back unranked. | Selection bar → **To pool**, <kbd>0</kbd>, <kbd>Delete</kbd> |
| Reset list | Sends everything ranked back to the pool, keeping tiers, pictures and tags. | **Reset list** above the pool |
| Quick rank | Shows the pool's items one at a time, big, with a button per tier. | **Quick rank**, or <kbd>Q</kbd> |
| Quick rank a subset | Quick rank goes through what the pool shows, so search, focus or filter first. | Pool search, **Focus ▾**, tag filter |
| Skip and back | Leaves an item for later, or takes the last one out again. | Quick rank → **Skip**, **Back** |
| Head to head | Sorts a tier of three or more by asking "this or that?", about n log n questions. With Focus on, it sorts only what's shown (two or more), in the places they already had. | ⇅ on a tier |
| Can't decide | Treats two items as equal and keeps their order. | Head to head → **Can't decide**, <kbd>=</kbd> |
| Undo and redo | Up to 80 steps of tiers, variants, deleted items, the look, the layout and grids (pins, axes, new and deleted grids). | ↶ ↷, <kbd>Ctrl/⌘ Z</kbd>, <kbd>Ctrl/⌘ Shift Z</kbd> |
| Progress count | Shows how many are ranked out of the total. | Under the pool |

## Ranking together and live

| Feature | What it does | Where |
| --- | --- | --- |
| Combine rankings | Friends rank the same list and send you their share links or list files; you get the group's list. | List menu → **Combine rankings…** |
| Who's in | Paste links, add .json or .zip list files, include your own list; name or remove each person. | Combine rankings |
| Group list | Each item placed by its average position across everyone who ranked it, in the tiers most lists share. | A new list, "<title> (group)" |
| Agreement | The most agreed and most disagreed items, how many ranked each, and who was closest to the group. | Results window after combining |
| One at a time | A clean full-screen view, the tiers big and the next item shown large: for ranking without the wall of pictures, and for ranking live on video. | More → **One at a time**, List menu → **One at a time…**, or <kbd>V</kbd> |
| One at a time's options | Theme, green or magenta background for chroma key, names on or off, pool order or shuffled, from scratch or unranked only. | Stream mode options |
| Stream controls | Number keys place the item, skip and back, undo, hide the hints for camera; drag or tap a tier too. | <kbd>1</kbd>–<kbd>9</kbd>, <kbd>→</kbd> <kbd>Space</kbd>, <kbd>←</kbd>, <kbd>U</kbd>, <kbd>H</kbd>, <kbd>Esc</kbd> |

## Tiers and charts

| Feature | What it does | Where |
| --- | --- | --- |
| Add a tier | Adds a tier at the bottom and opens its editor. | **Add tier** in the top bar |
| Insert a tier | Adds a tier between two others. | **+** in the gap between tier labels |
| Move a tier | Moves a tier up or down (back or on in a chart). | ↑ ↓ (← → in a chart) beside the tier |
| Tier editor | Label, optional subtitle, colour and text colour, previewed live. | Click a tier label, or ✎ |
| Cancel edits | Closing the editor without saving puts the tier back. | Tier editor → **Cancel**, <kbd>Esc</kbd> |
| Colour palette | Swatches shared by every list; add, recolour, remove or reset them. | Tier editor |
| Text colour | Your own label colour, or the theme's. | Tier editor → **Use theme** |
| Delete tier | Deletes a tier; its items go back to the pool. | Tier editor → **Delete tier** |
| Chart layout | Lays tiers out as a grid of labelled cells instead of rows. | Style → Tiers → Layout |
| Chart columns | Two to six cells across. | Style → Tiers → Columns |
| Tile shape | Square, portrait 2:3 (posters, book covers) or landscape 16:9 (thumbnails), per list. A tile holds as much picture as the square of its size, so the size slider means the same for every shape. Tiers, pool, charts, the hover tip, stream mode and exports all follow it; undo puts it back. | Style → Shape & spacing → Tile shape |
| Picture fit | Whole picture (with space around it), or filling the tile, cropped to the centre. Text tiles always stay whole. | Style → Shape & spacing → Pictures |
| Reset tiers | Replaces the tiers with the default ones; ranked items stay by row. | Style → Tiers → **Reset tiers** |
| Use these tiers for new lists | New lists (and Reset tiers) start with this list's tier names and colours. | Style → Tiers → **Use these tiers for new lists** |
| Forget mine | New lists go back to SS to U. | Style → Tiers → **Forget mine** |

## Finding and stats

| Feature | What it does | Where |
| --- | --- | --- |
| Pool search | Filters the pool by name or number, such as #25. | Pool search box, or <kbd>/</kbd> |
| Pool order | Shows the pool in the order items were added (Pokédex order for Pokémon), A to Z, Z to A, or shuffled; choosing Shuffled again deals a new shuffle. Only the screen changes, not the ranking; saved with the list. Quick rank and stream mode follow it. | The order button beside the pool search |
| Ranked matches | Matches already in tiers are highlighted, with a button to jump between them. | **N ranked ↓** above the pool, <kbd>Enter</kbd> |
| Find bar | A floating search for when the pool is hidden, saying which tier each match is in. | **Find**, or <kbd>F</kbd> |
| Show in pool | Opens the pool with the search when the matches aren't ranked yet. | Find bar → **Show in pool** |
| Hover labels | Picture, number, name, types, sprite, tags and note beside the pointer. | **Hover: On/Off** in the top bar |
| Stats overview | Ranked counts, a tier table and a favourites card for each breakdown. | **Stats**, or <kbd>I</kbd> |
| Breakdowns | Pictures, tags and a pack's own categories; for Pokémon also type, generation, evolution stage, legendary, forms, single or dual type, body colour, base stat total, sprite game and sprite style. | Stats → menu |
| Breakdown pages | A share ring, favourites by average tier, a where-each-ended-up table and a ring per tier. | Stats → any breakdown |
| Table views | Shows counts, share of the row, or share of the tier. | Stats → **Count**, **% of row**, **% of tier** |
| Both types | Counts dual types for both, or only for their first type. | Stats → Type |

## Pokémon pack

| Feature | What it does | Where |
| --- | --- | --- |
| Every Pokémon | All 1,025 species and their forms, kept in the browser and updated when the site's copy changes. | New Pokémon list |
| Forms | Choose which kinds of form (regional, Mega, Gigantamax, ones that play differently, cosmetic) are ranked on their own. | **Forms ▾** above the pool |
| One form at a time | Split a single form out, or merge it back into its species. | Forms bar in the quick picker or studio |
| Quick picker | Every sprite of a Pokémon grouped by game, to pick one without leaving the board. | Right-click (long-press) a Pokémon |
| Picker extras | Tags and a note, previous and next in the row, upload, back to default, or open in Studio. | Quick picker |
| Sprite kinds | Every game, animated, shiny, back, female, icons, grey tints, GO and costumes, Mystery Dungeon portraits and spin-off art. | Studio and quick picker |
| Show filters | Chips for which sprite kinds to list, with Default, Everything and Just the games. | **Show ▾** |
| Favourite sprites | Star sprites and list only those. | ★ on a card; **★ Favourites** |
| Your own pictures | Upload, paste or drop fan art into a Pokémon's gallery, kept for every list. | Studio or quick picker |
| Upload custom sprite | Uses your own picture as a Pokémon's sprite. | Studio → **Upload custom**; quick picker → **Upload** |
| Trim padding | Crops the empty border so the Pokémon fills its square. | Studio → More ▾ |
| Local sprites | Uses a downloaded sprites zip or folder, offline and faster. | Studio → More ▾ → **Load sprites zip**, **Load folder** |
| Sprite packs | Saves every picked sprite and your gallery in one zip, to move or keep offline. | Studio → More ▾ → **Export sprite pack**, **Import pack** |
| Pack with your defaults | Saves a Pokémon pack whose default sprites are the ones you picked. | List menu → **Export pack with my sprites as defaults** |
| Self-repair | A sprite that fails tries a mirror, and broken pictures fetch themselves again. | Automatic |

## Focus and the grid

Pokémon lists only. **Focus** shows a set of Pokémon (the Electric types, the starters, the legendaries) in the pool and
the tiers at once, so you can check their order among themselves. The **grid** turns your ranking into favourites:
the best-ranked Pokémon of each generation, type or other group, and you can pin your own pick where "the best" and
"my favourite" differ.

| Feature | What it does | Where |
| --- | --- | --- |
| Focus | Shows only the Pokémon you choose by type, generation, evolution stage, group (starter line, pseudo-legendary, legendary, box legend, mythical, Ultra Beast, Paradox) and form (standard, Mega, Gigantamax, regional, battle, cosmetic). Several in one group means any of them; several groups means all. Each choice shows how many of the list's Pokémon have it. Not saved: every list opens showing everything. | **Focus ▾** above the pool |
| Stage shortcuts | **Unevolved** (babies, first stages and Pokémon that don't evolve) and **Fully evolved** (final stages and Pokémon that don't evolve). | Focus ▾ → Stage |
| Focus in the tiers | The tiers hide what isn't chosen and close up, so the rest sit side by side in their real order. A line at the top says what's shown and how many of the ranked ones; **Change** and **Show all** are on it. | Above the tiers while Focus is on |
| Moving while focused | A dropped item lands straight after the shown one to its left (right before the first one, or after the last on empty space); a number key, a tier label, Quick rank and Stream mode put it after the last one shown; the hidden ones keep their places. Alt+arrows step past the next shown one. Select all and Shift-click ranges take only what's shown. | Tier list |
| Quick rank and Stream with Focus | Both go through what the pool shows. Stream's "All, from scratch" starts again only what Focus shows; the rest stays ranked. | **Quick rank**, Stream mode |
| Grid | Your favourite in each cell: the best-ranked Pokémon that fits, or your pin. Cells that fit nothing show —; ones with nothing ranked yet say how many there are to rank. | **Grid** tab, or <kbd>G</kbd> |
| Axes | What runs down and across: type, generation, stage, group or form, or one column (a favourite per row). Type both ways gives every type pairing, single types on the diagonal. | Grid → **Down**, **Across** |
| Which values | Show only some rows or columns, in the order you pick them (Grass, Fire, Water). | Grid → the button beside each axis |
| Layers | A third facet seen one value at a time, such as Gen × Type for final stages only, with how many fit each. | Grid → **Layers** |
| Grid focus | Each grid's own Focus, such as starters' first stages. | Grid → **Focus ▾** |
| Pins | Make any Pokémon in a cell its pick, whatever the ranking says; the ranking's pick still shows under it. Unpin to follow the ranking again. | Click a cell → **Pin** |
| A cell's Pokémon | Everything in the cell in your ranking order with its tier, then the unranked ones. | Click a cell |
| Back to the tiers | Goes to the tier list showing only that cell's Pokémon, to reorder them; or quick ranks its unranked ones. | Cell → **Show in the tiers**, **Quick rank** |
| Saved grids | Several grids per list, each with its own axes, values, layer, focus and pins, saved with the list (and in its files, backups and share links). Ready-made: Gen × Type, By type, By generation, Starters, Legendaries, Type × Type, Gen × Type by stage; or a copy of the open one. A grid's name follows its axes until you rename it. | Grid → tabs, **New grid ▾**, ⋯ → **Rename**, **Delete** |
| Grid picture | The grid as a PNG: the list's and grid's names, the headings, each pick and its name, and the "Made with" line if exports carry it. | Grid → ⋯ → **Download picture**, **Copy picture** |

## Studio

The **Studio** tab browses every picture each item could show. Pokémon lists get the Sprite Studio; lists of your own things get a picture chooser.

| Feature | What it does | Where |
| --- | --- | --- |
| Switch view | Moves between the tier list and the studio. | **Studio** tab, or <kbd>T</kbd> |
| My sprites | Every Pokémon with its chosen sprite, in Pokédex order. | Studio → **My sprites** |
| By Pokémon | Every version of one Pokémon's sprite, to click and use. | Studio → **By Pokémon** |
| Next unpicked | Jumps to the next Pokémon without a chosen sprite. | **Next unpicked**, or <kbd>N</kbd> |
| By Style | One sprite style for every Pokémon, applied to the unpicked or to all shown. | Studio → **By Style** |
| Studio list | Search, generation and picked filters, with a picked count; hide or show it. | Left panel; **◧ List** |
| Card size | Makes the studio cards bigger or smaller. | **Card** slider |
| Fold sections | Fold a game's section away, or all of them; remembered. | Section headings; **Collapse all** |
| Pick pictures | Every picture of one of your items, grouped by where it came from. | Studio → **Pick pictures** |
| All picks | Every item with the picture it shows now. | Studio → **All picks** |
| Item filter | Search by name; all, with several pictures, merged, or no picture yet. | Studio list search and menu |
| Find more pictures | Searches the web, or the item's wiki pages, for more choices. | **Find more pictures** |
| Add pictures | Adds your own pictures as choices, by file, paste or drop. | **Add pictures**, <kbd>Ctrl/⌘ V</kbd>, drag files in |
| New item | Makes a new item from a name, ready for a picture. | **New item** |

## Other packs and the pack builder

| Feature | What it does | Where |
| --- | --- | --- |
| Install a pack | Adds a pack file and offers to start a list from it. | File → **Load…** (the list menu's Packs part points there) |
| Packs list | Each pack with its size and variants, to start a list or remove it (✕). | List menu → Packs |
| Save this list as a pack | Your items, tags and pictures as a pack file to share or start lists from. | List menu → **Save this list as a pack** |
| Pack builder | Builds a pack from any wiki in five checked steps. | List menu → **Build a pack from a wiki…**; From a wiki → **Build a full pack instead…** |
| Find similar pages | Finds every page using an example page's info box, or a category and its sub-categories. | Pack builder → Wiki |
| Choose pages | Untick pages one by one or by category. | Pack builder → Pages |
| Tags and filters | Info box fields and categories become filters, renamed or joined, with dot colours. | Pack builder → Tags |
| Pictures and variants | Up to 120 pictures each, a minimum size, gallery pages, and variants by field or by name. | Pack builder → Pictures & variants |
| Build and check | A summary and spot-check, then start a list, save the file, or keep it in the browser. | Pack builder → Build |
| Polite requests | Requests are spaced out and slow down when a wiki pushes back. | Automatic |

## Looks and layout

| Feature | What it does | Where |
| --- | --- | --- |
| One designed look | Every new list starts in the built-in dark theme, whatever the system's setting: one look, designed as a whole, and every colour, font and size in it can be changed (lighter backgrounds too). A list saved with any other look (a light one, another interface font) opens exactly as it was saved. | Style → Themes |
| Your own themes | Save the current look as a theme, update, rename or delete it. | Style → **Save as new theme** |
| Restore default | Puts the built-in theme back after you've changed it. | ↺ on the theme card |
| Undo edits | Returns the look to the selected theme. | Style → **Undo edits** |
| Undo for Style | Every look change can be undone, and a slider drag counts once. | <kbd>Ctrl/⌘ Z</kbd> |
| Two levels | Style opens on themes and colours. Every other dial is under **Everything else**, which stays open or shut as you left it. | Style |
| Site name and logo | Your own name (also the page title), logo style, size and weight. | Style → Site name |
| Colours | Background, panels, text, muted text, accent and highlight. | Style → Colours |
| Row colours | A row background and how much of the tier colour tints it. | Style → Colours |
| Tier label text | Automatic black or white per tier, or one colour for all. | Style → Colours |
| Fonts | About 30 fonts for headings and interface text, with matching weights. | Style → Headings & tier labels, Interface text |
| Label styling | Label size, letter spacing and case. | Style → Headings & tier labels |
| Interface text size | Makes all interface text bigger or smaller. | Style → Interface text |
| Sprite labels | Names, numbers or both under pictures, with size and gap. | **Labels** menu; Style → Sprite labels |
| Shape and spacing | Roundness, label column width and row gap. | Style → Shape & spacing |
| Picture sizes | Separate sizes for pictures in tiers and in the pool. | **Tiers** slider; **Pool size** slider |
| Pool beside or below | Puts the pool beside the tiers or under them; the menu marks where it is now. | **Pool ▾** → **Beside the tiers**, **Below the tiers**, or <kbd>B</kbd> |
| Resize the pool | Drag the edge to resize; double-click to reset. | Pool edge |
| Hide the pool | Hides the pool, remembered for every list; choosing a place in the Pool menu brings it back. | **Pool ▾** → **Hidden**, or <kbd>P</kbd> |
| Hide the top bar | Hides the bar, remembered for every list. | **Hide bar**, <kbd>H</kbd>; **Show bar** brings it back |
| Top bar layout | Choose which groups show and in what order (unticked ones are under **More ▾**), the bar's size, and scrolling or wrapping. From the start the bar has Lists, the views, Share, undo, Style and File. | Style → Top bar |
| List name as logo | With the site name hidden, the list menu shows the list's name in the logo style. | Style → Top bar |

## Saving, sharing and exporting

| Feature | What it does | Where |
| --- | --- | --- |
| Autosave | Saves half a second after each change, and when the page closes. | Automatic |
| Save warnings | If the browser stops saving (storage full or blocked), a message says so and the list's name is marked "Not saved" until a save works. | Automatic |
| A list in each tab | Each tab can have its own list open and saves it, so two lists can be worked on side by side. A new tab opens the most recent list no other tab has open; the list menu marks lists open in another tab. Two tabs on the same list: the one that opened it last saves it, and the other stops and offers to take it back or open another list. | Automatic; **Use this tab for it**, **Open another list** |
| Keep storage | Asks the browser not to clear the site's storage once there's something to keep. | Automatic |
| Save list | A .json file, or a .zip with pictures when the list has uploaded ones. | File → **Save list**, <kbd>Ctrl/⌘ S</kbd> |
| Load | Opens a list, backup, pack, list zip, sprite pack or sprites zip. | File → **Load…**, <kbd>Ctrl/⌘ O</kbd> |
| Same-name files | A list file named like one you have can replace it or be added as new. | On load |
| Back up all lists | One file with every list, your pictures, gallery, installed and self-made packs, themes, palette, top bar layout, hidden views, One at a time's options, what's shown under More and ⋯, and default tiers: everything you'd need in another browser, or at another address. | File → **Back up all lists…** |
| Restore a backup | Adds a backup's lists beside yours; nothing is overwritten. Saved themes are added to yours; your other settings win. The page reloads with everything in use. | File → **Load…** |
| Backup reminder | After two weeks with 15 or more ranked, at most once a week. | Bar at the bottom; **Remind me next week** |
| List recovery | Rebuilds the list menu from saved lists if it goes missing. | Automatic |
| Copy share link | Puts the whole list inside a link, and says what won't travel. | File → **Copy share link** |
| Shared list | A link opens as a list to look at: the tiers and nothing else. **Rank these yourself** makes it yours with everything back in the pool, **Keep a copy** keeps their ranking, **Close** forgets it. | **Rank these yourself**, **Keep a copy**, **Close** |
| Held-back pictures | Pictures from unknown sites in a shared list wait until you ask. | **Show pictures from…** |
| Share window | One window for getting a list out: the picture as it will be saved on the left (lists over 400 pictures draw it when asked), and Save picture, Copy picture, Copy link and the other files on the right. | **Share** in the top bar, File → **Share…**, <kbd>E</kbd> |
| PNG | An ordinary picture to download, copy, or send to an app. The window says how many pixels it will be. | Share → **Save picture**, **Copy picture**, **Send to…** |
| SVG | Sharp at any size, in your fonts, with names on hover. | Share → **SVG** |
| PDF | Tier labels drawn as pictures, with searchable names underneath. | Share → **PDF** |
| CSV | Every item with its tier and position, for spreadsheets. | Share → **CSV** |
| Export options | Labels, detail per picture, empty tiers and notes, remembered per list. | Share window, or <kbd>E</kbd> |
| Title in exports | The list's name as a heading above the tiers, in the theme's heading font. On to begin with. | Share → **Title at the top** |
| Unranked items in exports | What the pool shows (its search and filters apply), in a section under the tiers headed "Not ranked". | Share → **Unranked items** |
| Made with line | A small line in the bottom corner with the site's address, so people who see the picture can find it. On to begin with. | Share → **Made with tierinator.com** |
| Tile shapes in exports | Pictures are drawn in the list's tile shape and fit, the same in PNG, SVG and PDF. | Exports |
| Pixel art | Pixel sprites are scaled up with hard edges. | Exports |
| Charts in exports | A chart's cells keep their grid, labels in a band across the top. | Exports |
| Cancel export | Stops a long export part way. | Progress window → **Cancel** |

## Keyboard

The full list is under ⌨ in the top bar, or <kbd>?</kbd>.

| Feature | What it does | Where |
| --- | --- | --- |
| Shortcuts window | Lists the shortcuts. | ⌨ in the top bar, or <kbd>?</kbd> |
| Open things | Style, add items, your lists, export, stats. | <kbd>S</kbd> <kbd>A</kbd> <kbd>L</kbd> <kbd>E</kbd> <kbd>I</kbd> |
| Switch lists | In the list menu each of your nine most recent lists has a number: <kbd>L</kbd> then <kbd>2</kbd> goes back to the list you had before. <kbd>↑</kbd> <kbd>↓</kbd> and <kbd>Enter</kbd> work too. | <kbd>L</kbd>, then <kbd>1</kbd>–<kbd>9</kbd> |
| Views | Hide the top bar or pool, move the pool, switch to the studio; on Pokémon lists, the grid and back. | <kbd>H</kbd> <kbd>P</kbd> <kbd>B</kbd> <kbd>T</kbd> <kbd>G</kbd> |
| Search | Pool search, or Find when the pool is hidden. | <kbd>/</kbd> <kbd>F</kbd> |
| Move between items | Tab into the tiers or pool, then move by what's on screen. | <kbd>Tab</kbd>, arrows, <kbd>Home</kbd> <kbd>End</kbd> |
| Select | Selects the focused item; Shift for a range, Ctrl/⌘ to add. | <kbd>Space</kbd> or <kbd>Enter</kbd> |
| Send | The selection, or the focused item, to a tier or the pool. | <kbd>1</kbd>–<kbd>9</kbd>, <kbd>0</kbd>, <kbd>Delete</kbd> |
| Move one item | Along its tier, or to the tier above or below; in a chart, to the next cell. | <kbd>Alt ←→↑↓</kbd>, <kbd>Alt Shift ←→</kbd> |
| Item menu | Opens the picture picker or item editor, as right-click does. | <kbd>Menu</kbd>, <kbd>Shift F10</kbd> |
| Select all | Everything in the area under the pointer. | <kbd>Ctrl/⌘ A</kbd> |
| Undo, redo | Steps back and forward. | <kbd>Ctrl/⌘ Z</kbd>, <kbd>Ctrl/⌘ Shift Z</kbd>, <kbd>Ctrl/⌘ Y</kbd> |
| Save, load | File shortcuts. | <kbd>Ctrl/⌘ S</kbd>, <kbd>Ctrl/⌘ O</kbd> |
| Escape | Closes, clears the selection, or brings the top bar back. | <kbd>Esc</kbd> |
| One at a time | Opens it. | <kbd>V</kbd> |
| Quick rank keys | Tier by number, skip, back, stop. | <kbd>1</kbd>–<kbd>9</kbd>, <kbd>→</kbd> or <kbd>S</kbd>, <kbd>←</kbd>, <kbd>Esc</kbd> |
| Head to head keys | Left better, right better, equal, stop. | <kbd>←</kbd> <kbd>→</kbd> <kbd>=</kbd> <kbd>Esc</kbd> |
| Step through | Previous or next in the picker, studio and item editor. | <kbd>←</kbd> <kbd>→</kbd> |
| Search jumps | Next or previous ranked match. | <kbd>Enter</kbd>, <kbd>Shift Enter</kbd> |

## Phones and tablets

| Feature | What it does | Where |
| --- | --- | --- |
| Pool under the tiers | New lists on narrow screens put the pool below, not beside. | Automatic, 720 px and under |
| Tap to rank | Tap items to select them, then tap a tier: the selection bar says so and has a button for every tier, so nothing needs scrolling to. | Tier list, selection bar |
| Hold to drag | Hold a picture for a moment and it lifts; drag it into a tier. | Tier list |
| Scroll, don't drag | A finger moving over tiles scrolls the page instead of dragging. | Tier list |
| Edit an item | Tap it, then **Edit** in the selection bar, for its picture, tags and note. | Selection bar |
| Share to apps | Sends the PNG straight to another app where the phone allows. | Share → **Send to…** |
| Narrow layouts | Tier labels, chart cells, windows, studio, stats and templates fit small screens. | Automatic |
| Top bar fit | The bar keeps Lists, Tiers/Studio, Share and More; the rest is under More. Nothing about keys or hover is offered on a touch screen. | Automatic |
| Finger-sized controls | On a phone, the buttons in the bars, menus, windows and Style are at least 44 px tall, the pool's tools sit in one row that scrolls sideways, and the selection bar sits at the bottom, under the thumb. | Automatic, touch screens 720 px and under |
| Home screen icon | A proper icon when added to the home screen, and in the browser tab. | Browser's add to home screen |

## Installing and offline

| Feature | What it does | Where |
| --- | --- | --- |
| Install | Add Tierinator to a phone's home screen or a computer's apps; it opens in its own window. | The browser's install or add to home screen |
| Works offline | After one visit the app, your lists and opened templates load without a connection. | Automatic |
| Update notice | A new version waits until you press **Reload**, so nothing changes mid-ranking. | Bottom of the screen after a deploy |

## Accessibility

| Feature | What it does | Where |
| --- | --- | --- |
| Ranking without a mouse | Every drag has a keyboard way, and Quick rank works from the keyboard alone. | See [Keyboard](#keyboard) |
| Visible focus | Focus always shows where you are. | Everywhere |
| Named controls | Tiles are buttons named after their item and say whether they're selected; tiers and pool are labelled areas. | Screen readers |
| Announced messages | Messages are read out as they appear. A message with Undo waits while the pointer or focus is on it, and when Delete was pressed from the keyboard, focus moves to Undo. | Screen readers |
| Choice menus | The Pool and pool order menus say which choice is in use; arrow keys move, Enter chooses, Esc goes back to the button. | Pool ▾, pool order |
| Readable-text guard | Text and muted text that would be hard to read on a theme are swapped for black or white. | Automatic |
| Readable labels | Tier labels and buttons pick black or white text for their colour. | Automatic |
| Reduced motion | Animation switches off when the system asks for less motion. | System setting |
| Contained windows | The template gallery keeps Tab inside it and closes with Esc. | Template gallery |
| Accessibility statement | What's done, the known gap, and how to report a barrier. | Privacy, terms and accessibility page |

## Privacy and safety

| Feature | What it does | Where |
| --- | --- | --- |
| No account | No sign-up, tracking, analytics, ads or cookies. | Everywhere |
| Stays in your browser | Lists, pictures, themes and settings are kept only in this browser. | Automatic |
| Delete everything | Removes every list, picture, theme and setting from this browser, and the offline copies of opened templates, then reloads. | File → About & privacy → **Delete everything** |
| About & privacy | What's stored, credits, and links to the privacy page and source. | File → **About & privacy** |
| Privacy page | Every outside site a feature talks to, and what it sees. | About & privacy → Privacy, terms and accessibility |
| No referrer | Outside sites are never told which page you came from. | Automatic |
| Local fonts | The three built-in fonts are served by the site; Google Fonts is asked only for others. | Automatic |
| Links stay private | A share link's list sits after the "#", which never reaches the site. | Copy share link |
| Checked pictures | A picture's type is read from its bytes, SVGs are redrawn as plain pictures, and oversized files are refused. | Every picture |
| Checked files | Lists, backups, packs, CSVs and links are read field by field, with limits. | Every file |
| Spreadsheet guard | CSV cells that start like formulas are written so spreadsheets don't run them. | Share → CSV |

## Limits

| What | Limit |
| --- | --- |
| Picture file | 25 MB, and at most 50 megapixels |
| Uploaded picture kept | 1,024 px on its longest side (animated pictures as they are) |
| List or pack file (.json) | 50 MB |
| Backup file (.json) | 200 MB |
| Zip | 64 MB per file inside; a list's pictures 256 MB together; its list or manifest 20 MB |
| CSV file | 5 MB, 5,000 rows, 50 cells a row, up to 50 new tiers |
| Share link | 30,000 characters, and 4 MB once unpacked |
| Undo | 80 steps |
| Text lengths | Tier label 40, subtitle 60, list name 60, item name 80, note 300, tag 24 characters |
| Your default tiers | 1 to 30 tiers |
| Chart | 2 to 6 cells across |
| Picture sizes | Tiers 28 to 160 px, pool 24 to 128 px, studio cards 48 to 256 px |
| Export detail | 128 to 1,024 px a picture |
| Packs | 20,000 items, 200 pictures each |
| Pack builder | Up to 120 pictures an item |
| Templates | 1 to 300 items, up to 20 tiers |
| Combine rankings | 2 to 30 lists |
| Tag dots | Four per tile |
| Grids | 30 per list, 5,000 pins each |

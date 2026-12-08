# The Art Institute of Chicago Gallery Notebook

**Live site:** https://gallery-notebook-b73d75302f22.herokuapp.com/

The site is hosted on Heroku. Notes saved on the live site reset whenever the app restarts.

## Team

**Team name:** Chicago Art Scribers

**Members:** Yvonne Flores-Garcia, Riddik Bhat, Daniel R.

## Application Name
The Art Institute of Chicago Gallery Notebook

## Application Description

Ever leave a museum full of wonderful thoughts, only to struggle to remember them later? The Art Institute of Chicago Gallery Notebook app helps you capture what catches your eye and what you think about it, right there in the gallery.

Start on the Home page, where you’ll find a featured artwork. From there, head to Search to find a specific piece in the Art Institute of Chicago’s collection, or visit the Explore by Style page. Select an artwork to open its Artwork Detail page, where you can view a large image and learn about the artist, date, medium, and credit line. As you explore, save the work to My Notebook with a note while your impressions are fresh. When you’re back home, open My Notebook to revisit the works you saved and the notes you made in the gallery. It’s an easy way to hold on to the details, impressions, and ideas you gathered during your museum visit.

## Need and Purpose

A museum visit can spark ideas, but those thoughts are easy to lose once you leave. The Art Institute’s website lets visitors explore its collection, but offers no way to preserve personal reflections. General note-taking apps, meanwhile, often lack the images and details that make each artwork memorable. The Gallery Notebook brings it all together, helping visitors remember which artworks caught their attention, and why.

## Target Audience

Our target audience is museum visitors who want their trips to the Art Institute to be more personal and memorable. We especially have in mind fellow Loyola students in the fine arts and humanities who need to track works for coursework, along with repeat visitors and members who want to keep a running record of what they've seen.

## Pages and User Activities

| Page | Route | What users can do |
| --- | --- | --- |
| Home | `/` | Read a short introduction to the app, see a featured artwork from the collection, and navigate to Search, Explore by Style, or My Notebook |
| Search | `/search` | Enter a keyword (artist, title, subject) and browse matching works from the Art Institute's collection, shown with thumbnail, title, artist, and date |
| Explore by Style | `/styles` | Choose an art movement (Impressionism, Surrealism, Cubism, and others) and browse a gallery of works in that style; open any work's detail page |
| Artwork Detail | `/artwork/:id` | View a large image of one work with its artist, date, medium, and credit line; save the work to My Notebook with a personal note and an optional rating from 1 to 5 |
| My Notebook | `/collection` | See every saved work with its note, its rating, and the date it was saved; open any work's detail page; edit or remove an entry |
| Edit Entry | `/collection/:id/edit` | Change the note or rating on a saved work, or cancel and return to My Notebook |
| Delete Entry | `/collection/:id/delete` | Read the note once more, then delete it or keep it and return to My Notebook |
| Help | `/help` | Read how to find artwork and keep notes, what to expect from saved notes on the live site, and how to use the site with a keyboard |

## Application Goals

1. **Fast discovery:** Let visitors find works in the Art Institute's collection in seconds by keyword or by artistic style, without leaving the app.
2. **An enduring personal resource:** Give each user a notebook of saved works and notes that persists between visits and can be edited or pruned at any time.
3. **Clear and accessible layout:** Show artwork images and information within a dynamic format that works by keyboard and screen reader as well as by mouse, so the collection is open to everyone.

## Tools and Software

| Category | Tool |
| --- | --- |
| Editor | Visual Studio Code |
| Version control | Git and GitHub |
| Runtime | Node.js |
| Back-end framework | Express.js |
| Templating | Handlebars |
| Database | SQLite |
| External API | Art Institute of Chicago API (api.artic.edu) |
| API testing | Hoppscotch |
| Hosting | Heroku |

The Art Institute API requires no key. The app sends the courtesy AIC-User-Agent header with every request.

## Usability and Accessibility

This section records how the site was reviewed against Nielsen's ten usability heuristics and WCAG 2.2 Level AA, what was found, and what was changed. It is kept up to date as the work continues. The latest full pass was on December 5, 2026.

### Method

**What was reviewed.** Every page a visitor can reach, in each state it can be in:

- Home
- Search: empty, with results, with no match, and with the museum not answering
- Artwork, and its "unavailable" state
- My Notebook: with notes, empty, and with a confirmation message
- Edit note
- Explore by Style: empty, with results, on view only, and with the museum not answering
- Help, Page not found, and the general error page

The four task flows in the next table were walked from start to finish.

**Usability.** Each page and flow was read against the ten heuristics. Every problem became a row in the issues table, with the number of the heuristic it concerns.

**Accessibility.** Each page was checked against WCAG 2.2 Level AA with:

- the W3C Nu HTML Checker, version 26.11.28
- WAVE and PageSpeed Insights (Lighthouse 13.6, mobile) on the live site
- axe-core 4.14 in Chrome 158 at window widths of 1280, 640 and 320 pixels (640 is what a 1280-pixel window shows at 200% zoom), with added tests for sideways scrolling, controls under 24 pixels, and text cut off when letter, word and line spacing are widened
- a scripted keyboard walk of every page with the Tab key, checking the order of stops and that each one shows the focus outline
- contrast ratios worked out for every pair of colours in the stylesheet

**Keeping the record.** To add a finding, add a row to the issues table with the next number, the page or flow, the heuristic number, and the WCAG criterion if one applies. When it is fixed, change its status to "Fixed" with the commit's short id.

### Task flows

| # | Flow | Path | State on December 5 |
| --- | --- | --- | --- |
| A | Find an artwork and save a note | Home > Search > a result > Artwork > "Save a note" > My Notebook | Works; ends with "Note saved." Issues 17, 18, 19 and 27 are open |
| B | Change a note | My Notebook > "Edit note" > "Save changes" > My Notebook | Works; ends with "Note updated." Issues 17, 21 and 22 are open |
| C | Delete a note | My Notebook > "Delete note" > My Notebook | Works; ends with "Note deleted." Issues 20 and 21 are open |
| D | Browse by style | Explore by Style > choose a movement > "Browse" > a result > Artwork | Works, with and without "Currently on view". Issue 25 is open |

### Issues and improvements

The Heuristic column gives the number of the heuristic in the table that follows this one.

| # | Page or flow | Issue found | Heuristic | WCAG | Improvement | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Search | A search that matched nothing returned the museum's best-known works, with no sign that nothing had matched | 1, 9 | | Only works containing the search words are returned; otherwise the page says so and suggests another word | Fixed `f65c6c4` |
| 2 | Search | Results gave no idea how many works had matched | 1 | | A count line, for example "Showing 12 of 155 works" | Fixed `7baecd2` |
| 3 | My Notebook | The saved date came from the server's clock, so a note saved in the evening showed the next day's date | 2 | | Dates are given in Chicago time | Fixed `0149daf` |
| 4 | Artwork | The museum's record, sent as JSON, is a bare page of data with no menu and no way back | 3, 8 | | The artwork page shows the same record in a closed section, indented, with an explanation; the bare page stays for those who want it | Fixed `41efa40`, `96e1ca3` |
| 5 | My Notebook | Line breaks typed in a note were lost when the note was shown | 2 | | Notes keep their line breaks | Fixed `74e9ced` |
| 6 | All pages | Only links had the site's focus outline; buttons and fields fell back on each browser's own | 4 | 2.4.7 | One 3-pixel outline on everything that can take focus | Fixed `74e9ced` |
| 7 | All pages | No shared design: browser-default buttons, an unstyled Edit form, and inline styles on Home | 4, 8 | | One stylesheet for every page. Black buttons act and blue underlined links navigate. Museum information is set like a gallery label; the reader's notes are set like notebook pages | Fixed `3f744f3`, `cce8508` |
| 8 | All pages | Buttons, fields and the checkbox were at browser-default sizes, some under 24 pixels | 4 | 2.5.8 | Buttons and fields are 44 pixels tall; the checkbox is 24 | Fixed `3f744f3` |
| 9 | All pages | The menu did not show which page was open | 1, 6 | | The open page is marked by heavier text and a bar, and by `aria-current` | Fixed `f989e43` |
| 10 | Flows A, B, C | Nothing confirmed that a note had been saved, changed or deleted | 1 | 4.1.3 | My Notebook opens with "Note saved.", "Note updated." or "Note deleted." | Fixed `f989e43` |
| 11 | Search, Artwork, Explore by Style | When the museum did not answer, the page kept its ordinary title | 9 | 2.4.2 | Those titles now begin "Error:" | Fixed `f989e43` |
| 12 | All pages | The site name was plain text, so the header seemed to offer no quick way Home | 3, 7 | | First made a link to Home (`f989e43`). WAVE then flagged it and the Home menu item as neighbouring links to the same address, so the site name is plain text again and Home stays first in the menu | Revised December 6 |
| 13 | Artwork | W3C checker error: the data box had a label but no role to carry it | 4 | 4.1.2 | The box is a named region | Fixed `4b36322` |
| 14 | Page not found | The message said the page might not have "been built yet", wording left from development | 2 | | Reworded, with links to Home and Search | Fixed `4b36322` |
| 15 | All pages | There was no help anywhere on the site | 10 | 3.2.6 | A Help page, in the menu on every page | Fixed `c28ef3d` |
| 16 | All pages | No page description, and no site icon, so every page made one failed request | 4 | | Both added | Fixed `f989e43`, `b8dfb97` |
| 17 | Flows A, B | An empty note or an invalid rating is answered with one line of text on a blank page, and the typed note is lost | 5, 9 | 3.3.1, 3.3.3 | Show the form again with the message beside its field (`aria-describedby`, `aria-invalid`) and the note kept | Open |
| 18 | Flow A | If the museum does not answer while a note is being saved, the general error page appears | 9 | | A "note not saved" page that keeps the note | Open |
| 19 | Flows A, B | A note over 1,000 characters that gets past the form's own limit is cut short without notice | 1, 5 | | Refuse it with a message instead | Open |
| 20 | Flow C | "Delete note" acts at once and cannot be undone | 3, 5 | 3.3.4 | A confirmation page before deleting | Open |
| 21 | My Notebook | Every entry has the same "Edit note" and "Delete note" labels | 6 | | Labels that name the artwork | Open |
| 22 | Edit note | The rating is a number box here but a list on the Save form | 4 | | The same list on both | Open |
| 23 | My Notebook | The confirmation is not part of the page title, so a screen-reader user may not hear it when the page opens | 1 | 4.1.3 | Put it in the title as well | Open |
| 24 | Home | The feature is headed "Today's Feature" although the work does not change daily; its image is described only as "Today's Featured Artwork"; a full-size image is loaded for a small space | 2, 8 | 1.1.1 | Name the work in the heading and the description; load an image of the right size | Open |
| 25 | Explore by Style | The results have no heading (Search has one), and a style has the same page title with and without "on view" | 4, 6 | 2.4.2 | Add the heading; give each view its own title | Open |
| 26 | Search, Explore by Style | When the museum supplies no description of an image, the title is used, and a screen reader then says the title twice | 8 | | Leave the description empty in that case | Open |
| 27 | Artwork | The only way back to the results is the browser's Back button | 3 | | Links back to Search and My Notebook | Open |
| 28 | Search, Explore by Style | Only the first twelve works are shown | 7 | | Accepted for now: the count line says how many matched, and Help suggests adding a word | Accepted |

### The ten heuristics

| # | Heuristic | How the site meets it | Issues |
| --- | --- | --- | --- |
| 1 | Visibility of system status | Result counts; the open page marked in the menu; a confirmation after every change to a note; "Loading..." while the data box fills; an "On view in..." line for works on display | 1, 2, 9, 10, 19, 23 |
| 2 | Match between the system and the real world | Plain names ("My Notebook", "Save a note"); results labelled as a gallery labels its works, with title, then artist and date; dates in Chicago time; notes that look like notebook pages | 3, 5, 14, 24 |
| 3 | User control and freedom | The menu and a link Home on every page; "Back to My Notebook" on the Edit form; return links on the error and not-found pages; nothing is saved until a button is pressed | 4, 12, 20, 27 |
| 4 | Consistency and standards | One stylesheet; buttons act and links navigate, each with one look; the same result layout on Search and Explore by Style; HTML that passes the W3C checker | 6, 7, 8, 13, 16, 22, 25 |
| 5 | Error prevention | Required fields; length limits on the search box (100) and on notes (1,000); styles chosen from a list, and ratings too on the Save form; the server checks everything again | 17, 19, 20 |
| 6 | Recognition rather than recall | Search words stay in the box and in the results heading; the chosen style stays selected; the Edit form shows the artwork's title and the existing note; each notebook entry shows the image, title and artist | 9, 21, 25 |
| 7 | Flexibility and efficiency of use | A "Skip to main content" link; every search and style view has an address that can be bookmarked or shared; the "on view" filter; the museum's record as JSON for those who want the data | 12, 28 |
| 8 | Aesthetic and minimalist design | Artworks shown whole on a plain grey board; museum facts in a plain sans-serif and the reader's notes in a serif on ruled lines; technical data kept in a closed section | 4, 7, 24, 26 |
| 9 | Help users recognize, diagnose and recover from errors | When the museum does not answer, the page says so in its own words and says what to do; a search with no match suggests another word; the not-found page links to Home and Search | 1, 11, 17, 18 |
| 10 | Help and documentation | A Help page in the menu on every page; a label on every field, with "(optional)" where a field may be left empty | 15 |

### WCAG 2.2 Level AA

| Criterion | Status | How it is met, or what is open |
| --- | --- | --- |
| **Keyboard access** | | |
| 2.1.1 Keyboard | Met | Every control is a native link, button, field or `<summary>`. The scrolling data box takes focus so it can be scrolled with the arrow keys |
| 2.1.2 No Keyboard Trap | Met | The Tab key moves through every control on every page and never gets stuck |
| 2.4.1 Bypass Blocks | Met | "Skip to main content" is the first stop on every page |
| 2.4.3 Focus Order | Met | The order of stops follows the page; no `tabindex` above 0 is used |
| **Visible focus** | | |
| 2.4.7 Focus Visible | Met | A 3-pixel blue outline, set 2 pixels off the control, at 8.4:1 against the page. No outline is removed anywhere |
| 2.4.11 Focus Not Obscured (Minimum) | Met | Nothing on the site is fixed in place or laid over the page |
| **Contrast** | | |
| 1.4.3 Contrast (Minimum) | Met | The lowest text pair is 5.9:1 (see the next table) |
| 1.4.11 Non-text Contrast | Met | Field borders 5.3:1; focus outline 8.4:1; the bar under the open menu item 21:1 |
| 1.4.1 Use of Color | Met | Links in text are underlined; the open page is marked by weight and a bar; messages are words, not colour alone |
| **Text alternatives** | | |
| 1.1.1 Non-text Content | Partly | Artwork images carry the museum's own description, or the title when it gives none; notebook images are named by title and artist. Open: issue 24 |
| **Labeled form controls** | | |
| 1.3.1 Info and Relationships | Met | Landmarks, one `<h1>` per page with `<h2>` below it, lists, and a description list for an artwork's facts |
| 3.3.2 Labels or Instructions | Met | Every field has a visible `<label>`; optional fields say so |
| 4.1.2 Name, Role, Value | Met | Native controls throughout; ARIA only as listed in the inventory |
| 2.5.3 Label in Name | Met | Each control's accessible name is its visible text |
| **Accessible error feedback** | | |
| 3.3.1 Error Identification | Partly | Museum failures are stated in text in a `role="alert"` message. Form errors are stated in text, but away from the form. Open: issue 17 |
| 3.3.3 Error Suggestion | Partly | Open: issue 17 |
| 3.3.4 Error Prevention (Legal, Financial, Data) | Open | Changes to a note are checked before saving. Deleting is not yet confirmed. Open: issue 20 |
| 4.1.3 Status Messages | Met | Confirmations use `role="status"`; failures use `role="alert"`. Refinement open: issue 23 |
| **Other criteria** | | |
| 1.4.4 Resize Text | Met | Sizes are in `rem`; every page was checked at 200% |
| 1.4.10 Reflow | Met | No sideways scrolling at 320 pixels on any page |
| 1.4.12 Text Spacing | Met | With wider letter, word and line spacing, nothing is cut off |
| 2.4.2 Page Titled | Partly | Every page has its own title, and error states begin "Error:". Open: issue 25 |
| 2.4.4 Link Purpose (In Context) | Met | Link text names where the link goes |
| 2.4.5 Multiple Ways | Met | The menu reaches every page; artworks can be found by Search or by Explore by Style |
| 2.4.6 Headings and Labels | Met | Headings and labels say what follows them |
| 2.5.8 Target Size (Minimum) | Met | Every control is at least 24 by 24 pixels |
| 3.1.1 Language of Page | Met | `lang="en"` |
| 3.2.1 On Focus, 3.2.2 On Input | Met | Nothing changes until a button is pressed |
| 3.2.3 Consistent Navigation | Met | The same menu, in the same order, on every page |
| 3.2.6 Consistent Help | Met | Help is the last item of the menu on every page |
| 3.3.7 Redundant Entry | Met | No form asks for anything entered earlier |

Criteria about audio, video, time limits, motion, dragging (2.5.7) and signing in (3.3.8) do not apply: the site has none of these.

**Contrast ratios.** WCAG asks for at least 4.5:1 for text and 3:1 for the edges of controls.

| Pair | Colours | Ratio |
| --- | --- | --- |
| Text, headings, menu | `#000000` on `#ffffff` | 21:1 |
| Secondary text (artist, date, counts, footer) | `#4a4a4a` on `#ffffff` | 8.8:1 |
| Links | `#0b4f8a` on `#ffffff` | 8.4:1 |
| Note text on paper | `#1c2b4d` on `#ffffff` | 13.9:1 |
| Note text where it meets a ruled line | `#1c2b4d` on `#c5d3e6` | 9.2:1 |
| Delete button, error text | `#a11a1a` on `#ffffff` | 7.8:1 |
| Error message | `#a11a1a` on `#fbeeee` | 6.9:1 |
| Confirmation message | `#1e6b34` on `#eef6f0` | 5.9:1 |
| Data box text | `#000000` on `#ececec` | 17.7:1 |
| Field borders | `#6b6b6b` on `#ffffff` | 5.3:1 |

### Evaluator results

**Before** any design or accessibility change (live site, December 5, 2026, commit `55ad022`):

| Page | W3C checker: errors / warnings / info | WAVE: errors / contrast errors / alerts | PageSpeed, mobile: performance / accessibility / best practices / SEO |
| --- | --- | --- | --- |
| Home | 0 / 0 / 5 | 0 / 0 / 1 | 98 / 100 / 100 / 91 |
| Search results | 0 / 0 / 4 | not run | not run |
| Artwork | 1 / 0 / 4 | not run | not run |
| My Notebook | 0 / 0 / 4 | not run | not run |
| Edit note | 0 / 0 / 4 | not run | not run |
| Explore by Style | 0 / 0 / 4 | not run | not run |

- The one W3C error was issue 13.
- The W3C info lines were trailing slashes on `<meta>`, `<link>` and `<img>` tags, since removed.
- The WAVE alert was "Possible heading" on the site name. The site name is not a section heading, so it stays out of the heading outline; it now sits in a plain block (issue 12).

**After** the changes so far (December 5, 2026, afternoon):

| Check | Result |
| --- | --- |
| W3C checker, same version, on 18 page states of a local copy | 0 errors, 0 warnings, 0 info lines |
| axe-core in Chrome, WCAG 2.2 A and AA rules, 17 page states at three widths | No failures. One best-practice advisory, recorded as issue 26 |
| Sideways scrolling, target size and text spacing tests | Pass on every page at every width |
| Keyboard walk | "Skip to main content" is the first stop on every page; every stop shows the outline |
| WAVE and PageSpeed on the live site | Not yet rerun |

### Semantics and ARIA

Native HTML does most of the work: `<header>`, `<nav>`, `<main>` and `<footer>`; one `<h1>` per page; lists for menus, results and notes; a description list for an artwork's facts; a `<label>` for every field; a `<button>` for every action; and `<details>` with `<summary>` for the section that opens and closes.

ARIA is used in seven places, each where HTML alone has no way to say the same thing. No role repeats what an element already is.

| ARIA | Where | Why it is needed |
| --- | --- | --- |
| `aria-label="Main"` | The menu's `<nav>` | Gives the landmark a name |
| `aria-current` | The menu link for the open page (`"page"`), and the My Notebook link on pages inside it (`"true"`) | HTML cannot mark a link as the current one |
| `role="status"` | The confirmation after a note is saved, changed or deleted | Marks it as a status message for screen readers, without moving focus |
| `role="alert"` | The messages shown when the museum does not answer | Marks them as urgent |
| `role="search"` | The search form | Makes the form a search landmark. The newer `<search>` element does the same but is not yet known to every browser and screen reader |
| `aria-labelledby` | The "Save a note" section | Names the section by its own visible heading |
| `role="region"`, `aria-label`, `tabindex="0"` | The scrolling data box on the artwork page | A box that scrolls must take keyboard focus, and a focusable box needs a role and a name |

## Development

### Requirements
- Node.js 26 (the version the hosted site runs; `package.json` names it)
- npm

### Run the app
1. `npm install`
2. `npm start`
3. Open http://localhost:3000

Use `npm run dev` while developing. It restarts the server when a JavaScript file changes.

### Routes
| Method | Route | Purpose | Data it accepts | Uses |
| --- | --- | --- | --- | --- |
| GET | `/` | Home page with a featured artwork | None | |
| GET | `/search` | Searches the museum's collection and shows the results | `q` in the address | Art Institute API |
| GET | `/artwork/:id` | Shows one artwork, with the form for saving a note | Artwork id in the address | Art Institute API |
| GET | `/api/artworks/:id` | Returns one artwork's museum record as JSON | Artwork id in the address | Art Institute API |
| GET | `/styles` | Shows works in one art movement | `style` and `onView` in the address | Art Institute API |
| GET | `/help` | Explains how to use the site | None | |
| GET | `/collection` | My Notebook: lists every saved note | Optional `status` in the address, added by the site after a note is saved, changed or deleted | `getAllNotes` (Retrieve) |
| POST | `/collection` | Saves a note about an artwork. If the note fails a check, shows the form again with a message and the note kept | Form fields `artworkId`, `note`, `rating` | Art Institute API, `createNote` (Create) |
| GET | `/collection/:id/edit` | Shows the form for editing one note | Note id in the address | `getNoteById` (Retrieve) |
| POST | `/collection/:id/edit` | Updates a note. If the note fails a check, shows the form again with a message and the note kept | Note id in the address; form fields `note`, `rating` | `getNoteById`, `updateNote` (Update) |
| GET | `/collection/:id/delete` | Shows one note and asks before deleting it | Note id in the address | `getNoteById` (Retrieve) |
| POST | `/collection/:id/delete` | Deletes a note | Note id in the address | `deleteNote` (Delete) |

The artwork page shows the JSON from `/api/artworks/:id` in its "Museum data for this work (JSON)" section.

### Project layout
| Path | Purpose |
| --- | --- |
| `app.js` | Middleware and all routes |
| `database.js` | Every SQL query, each labeled, as functions the routes call |
| `notebook.db` | The SQLite database file |
| `reset-db.js` | Restores the database to three sample notes |
| `views/layout.hbs` | Shared page frame: head, navigation and footer |
| `views/` | One template per page, holding only that page's content |
| `views/partials/` | Pieces shared by several pages: the note fields used by every note form |
| `assets/` | Static files: the site icon, and the folders `css/` and `images/` |

The `hbs` package wraps every page in `views/layout.hbs` automatically.

When a route renders a page, pass named values only, for example `res.render('edit-note', { noteText: req.body.note })`. Never pass `req.body` or `req.query` whole.

### Database
Saved notes reside in `notebook.db`, a SQLite file in the project folder. The app creates the `notes` table at startup if it is missing.

- `npm run reset-db` removes every note and restores three sample notes.
- Saving, editing or deleting a note while testing changes `notebook.db`, so Git lists it as modified. Run `git restore notebook.db` to discard those test changes before committing other work.


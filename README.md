# The Art Institute of Chicago Gallery Notebook

**Live site:** https://gallery-notebook-b73d75302f22.herokuapp.com/

The site was hosted on Heroku. The Heroku app was connected to this GitHub repository and deployed the `main` branch automatically after every push. Notes saved on the live site reset whenever the app restarted.

**This is the `New_Nav_Integration` branch.** It rearranges the header: the team's logo and the site's name stand at the left, with the menu beside them. Assignment 3 as submitted is the `main` branch, which this branch leaves untouched. The review of the new header is recorded as issues 36 to 42.

**Site for this branch:** https://gallery-notebook-newnav-984a36cc546d.herokuapp.com/

This was a separate Heroku app that ran only this branch. It was updated by hand and was not connected to GitHub, so the live site above was unaffected by it.

**Retired on December 16, 2026.** The project has been graded and both Heroku apps have been closed, so neither address above answers any longer. The rest of this README describes the sites as they ran; the results recorded for this branch were measured on its own site on December 15. The code still runs on your own computer: see "Run the app" near the end.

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
| Hosting | Heroku, until the site was retired on December 16, 2026 |

The Art Institute API requires no key. The app sends the courtesy AIC-User-Agent header with every request.

## Usability and Accessibility

This section records how the site was reviewed against Nielsen's ten usability heuristics and WCAG 2.2 Level AA, what was found, and what was changed. It was kept up to date while the work continued. The latest full pass was on December 9, 2026. A review of the new header followed on December 14 and 15 (issues 36 to 42).

### Method

**What was reviewed.** Every page a visitor can reach, in each state it can be in:

- Home
- Search: empty, with results, with no match, and with the museum not answering
- Artwork, its "unavailable" state, and its Save form after a failed check
- My Notebook: with notes, empty, and with a confirmation message
- Edit note, and the same form after a failed check
- Delete note, the page that asks before a note is deleted
- "Note not saved", shown when the museum does not answer during a save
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

**A second reviewer.** On December 6 another member of the team ran WAVE on seven pages of the live site, checked the result pages at 200% zoom, saved a note from a phone, and read the wording of every page. Those findings are issues 29, 30 and 32.

**Hands-on testing.** On December 8 a third member tested the live site in Safari with the keyboard alone, with VoiceOver, at 200% zoom, and with unusual input. The results are under "Hands-on checks", and the one fault found is issue 34. A final pass in Chrome, Safari and Firefox followed on December 9.

**The new header.** On December 14 the header was rearranged on this branch and the team's logo was added. Before the change went further, every page was checked again on a local copy with the tools listed above, and the header was examined on its own: its links, the names a screen reader hears, its height on a phone, and how well the logo reads. Those findings are issues 36 to 41. On December 15 the header was set beside the earlier one and refined (issue 42). The site for this branch was then checked with the W3C checker, WAVE and PageSpeed, and by hand in Chrome, Safari and Firefox, with VoiceOver in Safari.

**Keeping the record.** To add a finding, add a row to the issues table with the next number, the page or flow, the heuristic number, and the WCAG criterion if one applies. When it is fixed, change its status to "Fixed" with the commit's short id.

### Task flows

| # | Flow | Path | State on December 9 |
| --- | --- | --- | --- |
| A | Find an artwork and save a note | Home > Search > a result > Artwork > "Save to My Notebook" > My Notebook | Works; ends with "Note saved." A note that fails a check comes back on the form, with the message beside the field |
| B | Change a note | My Notebook > "Edit note" > "Save changes" > My Notebook | Works; ends with "Note updated." Errors are handled as in flow A |
| C | Delete a note | My Notebook > "Delete note" > "Delete this note" > My Notebook | Works; the site asks first, and "Keep this note" returns without deleting. Ends with "Note deleted." |
| D | Browse by style | Explore by Style > choose a movement > "Browse" > a result > Artwork | Works, with and without "Currently on view" |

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
| 17 | Flows A, B | An empty note or an invalid rating was answered with one line of text on a blank page, and the typed note was lost | 5, 9 | 3.3.1, 3.3.3 | The form comes back with a summary above it, the message beside its field (`aria-describedby`, `aria-invalid`), the cursor in that field, and the note kept | Fixed `445e00b` (Save), `7f7483d` (Edit) |
| 18 | Flow A | If the museum did not answer while a note was being saved, the general error page appeared | 9 | | A "Note not saved" page that keeps the note and offers "Try saving again" | Fixed `445e00b` |
| 19 | Flows A, B | A note over 1,000 characters that got past the form's own limit was cut short without notice | 1, 5 | | It is refused with a message that gives its length. A line break counts as one character | Fixed `445e00b`, `7f7483d` |
| 20 | Flow C | "Delete note" acted at once and could not be undone | 3, 5 | 3.3.4 | "Delete note" opens a page that shows the note and asks. "Delete this note" removes it; "Keep this note" returns to My Notebook | Fixed `7f7483d` |
| 21 | My Notebook | Every entry had the same "Edit note" and "Delete note" labels | 6 | 2.4.4 | A screen reader hears the artwork as well, for example "Edit note for Nighthawks". The visible words are unchanged | Fixed `7f7483d` |
| 22 | Edit note | The rating was a number box here but a list on the Save form | 4 | | Both forms use one shared set of fields and one set of checks | Fixed `7f7483d` |
| 23 | My Notebook | The confirmation was not part of the page title, so a screen-reader user might not hear it when the page opened | 1 | 4.1.3 | The title begins with it, for example "Note saved: My Notebook" | Fixed `7f7483d` |
| 24 | Home | The feature was headed "Today's Feature" although the work does not change daily; its image was described only as "Today's Featured Artwork"; a full-size image was loaded for a small space | 2, 8 | 1.1.1 | The heading reads "Featured artwork". The description names the work, its maker and its date. The image is requested 600 pixels wide, with its width and height stated so the page does not shift as it loads | Fixed `18f2df6`, `04856b3`, `b9ad4bf` |
| 25 | Explore by Style | The results had no heading (Search has one), and a style had the same page title with and without "on view" | 4, 6 | 2.4.2 | A "Results for ..." heading. The title ends ", on view" when the box is checked | Fixed `b1ee4b5`, `7f7483d` |
| 26 | Search, Explore by Style | When the museum supplied no description of an image, the title was used, and a screen reader then said the title twice | 8 | 1.1.1 | Thumbnails in lists now have an empty description in every case, so each work is named once, by its title (see issue 31) | Fixed `7f7483d`, `e2ba2d0` |
| 27 | Artwork | The only way back to the results was the browser's Back button | 3 | | A line at the foot of the page links to Search, Explore by Style and My Notebook | Fixed `4c183d5` |
| 28 | Search, Explore by Style | Only the first twelve works are shown | 7 | | Accepted for now: the count line says how many matched, and Help suggests adding a word | Accepted |
| 29 | All pages, Help | WAVE "Redundant link": two neighbouring links to the same address. The site name and the Home menu item on every page; two links to My Notebook on Help. Found by the second reviewer | 8 | | The site name is plain text again (issue 12), and the second Help link is plain text | Fixed `bd8e172`, `04856b3` |
| 30 | Help | "Tick" is British usage. Found by the second reviewer | 2 | | "Select" throughout | Fixed `04856b3` |
| 31 | Search, Explore by Style | WAVE "Long alternative text" and "A nearby image has the same alternative text" on result lists: 11 alerts on one Search page and 4 on one style page, all from the museum's image descriptions | 8 | 1.1.1 | An empty description on every list thumbnail, My Notebook's included, since the title is beside it; the full description stays on the artwork page. A thumbnail that fails to load shows a "No image available" tile. Both pages now show no alerts | Fixed `7f7483d`, `e2ba2d0` |
| 32 | Artwork | WAVE "Long alternative text" on the main image. Found by the second reviewer | 8 | 1.1.1 | Accepted: it is the museum's own description, written for people who cannot see the work, and this is the page where it belongs | Accepted |
| 33 | Explore by Style | When the museum did not answer, the "Results for ..." heading still appeared above the message | 1, 9 | | The heading is shown only when the museum has answered | Fixed `0252862` |
| 34 | Help | At 200% in Safari the numbers of the "Save a note" steps were partly cut off at the left edge. Found in the hands-on testing of December 8 | 4 | 1.4.4 | More room to the left of list items, the same for numbered and bulleted lists | Fixed `124520c` |
| 35 | Home | The museum replaced its photograph of the lion, and the feature image, whose address was written into the template, stopped showing. Found on December 14 | 8 | | The template names the museum's current image. Every other page already asks the museum for the image on each visit | Fixed `97e7071` |
| 36 | All pages | The header carried no mark of the team, and on a wide screen the site name and the menu took two rows | 4, 8 | | The team's logo stands at the top left, where visitors expect one, with the site name beside it and the menu on the same row. On a narrow screen the menu drops below | Improved `8aa6b48`, `6ec7bdb` |
| 37 | All pages | In the first version of the new header the logo was a link to Home and stood beside the Home menu item: two neighbouring links to the same address, the fault already met in issues 12 and 29. The link's own label also took the place of the image's description | 8 | | The logo is a plain image described as "Chicago Art Scribers", and Home stays first in the menu | Fixed `6ec7bdb` |
| 38 | All pages | In that first version the site's name was no longer on any page, only in the browser tab. The logo names the team, not the site | 1, 6 | | The site name stands beside the logo on every page | Fixed `6ec7bdb` |
| 39 | All pages | The logo's lettering was set at about 9 pixels when the logo is shown at its 80-pixel size, and the image had no stated width and height, so the page could shift as it loaded | 8 | | The lettering fills more of the same square and is set at 13 pixels or more; the image states its size | Fixed `6ec7bdb`, `a75cfd3` |
| 40 | All pages | The menu's landmark was named "Main navigation", which a screen reader reads as "Main navigation, navigation". On the Edit and Delete pages the My Notebook link was marked as the page itself | 4 | 4.1.2 | The landmark is named "Main" again. On pages inside My Notebook the link is marked `aria-current="true"`, as before | Fixed `6ec7bdb` |
| 41 | All pages | In the menu, the bar shown under a link on hover was the same black as the bar under the open page. The new header's styles were indented with spaces, and ten colour variables and two blocks were never used | 1, 4 | | Hover shows a grey bar again, so only the open page has the black one. The unused rules are gone and the stylesheet follows the project's formatting | Fixed `6ec7bdb` |
| 42 | All pages | A second look at the new header, set beside the earlier one. When it stacked, on a narrow screen or at 200% zoom, it was taller than before: at 200% zoom the page's heading began more than halfway down the screen. On screens a little wider than a phone the menu broke into two rows beside the logo. The dividing line ran past the page's content, and the skip link had lost its rounded corners and weight | 4, 8 | | Stacked, the menu rests on the dividing line, which recovers 32 pixels of height. The menu sits beside the logo only when it fits on one line. The line ends at the content's edges, and the skip link matches the other controls again | Fixed `dad3e0c` |

### The ten heuristics

| # | Heuristic | How the site meets it | Issues |
| --- | --- | --- | --- |
| 1 | Visibility of system status | The site's name on every page; result counts; the open page marked in the menu; a confirmation after every change to a note, on the page and at the start of its title; "Loading..." while the data box fills; an "On view in..." line for works on display | 1, 2, 9, 10, 19, 23, 33, 38, 41 |
| 2 | Match between the system and the real world | Plain names ("My Notebook", "Save a note"); results labelled as a gallery labels its works, with title, then artist and date; dates in Chicago time; notes that look like notebook pages | 3, 5, 14, 24, 30 |
| 3 | User control and freedom | The menu on every page, with Home first; "Cancel and return to My Notebook" on the Edit form; a page that asks before a note is deleted, with "Keep this note"; links onward at the foot of every artwork page; return links on the error and not-found pages; nothing is saved until a button is pressed | 4, 12, 20, 27 |
| 4 | Consistency and standards | One stylesheet; buttons act and links navigate, each with one look; the same result layout on Search and Explore by Style; the same note fields and checks on the Save and Edit forms; HTML that passes the W3C checker; the team's logo at the top left of every page | 6, 7, 8, 13, 16, 22, 25, 34, 36, 40, 41, 42 |
| 5 | Error prevention | Required fields; length limits on the search box (100) and on notes (1,000); styles and ratings chosen from lists; deleting asks first; the server checks everything again | 17, 19, 20 |
| 6 | Recognition rather than recall | Search words stay in the box and in the results heading; the chosen style stays selected; the Edit form shows the artwork's title and the existing note; the delete page shows the note in question; each notebook entry shows the image, title and artist | 9, 21, 25, 38 |
| 7 | Flexibility and efficiency of use | A "Skip to main content" link; every search and style view has an address that can be bookmarked or shared; the "on view" filter; the museum's record as JSON for those who want the data | 12, 28 |
| 8 | Aesthetic and minimalist design | Artworks shown whole on a plain grey board; museum facts in a plain sans-serif and the reader's notes in a serif on ruled lines; technical data kept in a closed section; no link or image description repeats its neighbour | 4, 7, 24, 26, 29, 31, 32, 35, 36, 37, 39, 42 |
| 9 | Help users recognize, diagnose and recover from errors | When the museum does not answer, the page says so in its own words and says what to do; a form that fails a check comes back with the message beside the field and the typed note kept; a search with no match suggests another word; the not-found page links to Home and Search | 1, 11, 17, 18, 33 |
| 10 | Help and documentation | A Help page in the menu on every page; a label on every field, with "(optional)" where a field may be left empty | 15 |

### WCAG 2.2 Level AA

| Criterion | Status | How it is met |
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
| 1.1.1 Non-text Content | Met | The artwork page's image carries the museum's own description, or the title when it gives none. Home's feature image names the work, its maker and its date. Thumbnails in lists have an empty description, because the title beside each one already names the work. The logo is described by the team's name |
| **Labeled form controls** | | |
| 1.3.1 Info and Relationships | Met | Landmarks, one `<h1>` per page with `<h2>` below it, lists, and a description list for an artwork's facts |
| 3.3.2 Labels or Instructions | Met | Every field has a visible `<label>`; optional fields say so |
| 4.1.2 Name, Role, Value | Met | Native controls throughout; ARIA only as listed in the inventory |
| 2.5.3 Label in Name | Met | Each control's accessible name is its visible text, or begins with it ("Edit note for Nighthawks") |
| **Accessible error feedback** | | |
| 3.3.1 Error Identification | Met | A form that fails a check comes back with a `role="alert"` summary, the field marked `aria-invalid`, a message beginning "Error:" tied to the field by `aria-describedby`, and a page title beginning "Error:". Museum failures are stated in text in a `role="alert"` message |
| 3.3.3 Error Suggestion | Met | Each message says what to do: "Write a note before saving.", "Shorten it to 1,000 or fewer.", "Choose a rating from 1 to 5 stars, or No rating." |
| 3.3.4 Error Prevention (Legal, Financial, Data) | Met | A note is checked before it is saved or changed. Deleting opens a page that shows the note and asks for confirmation |
| 4.1.3 Status Messages | Met | Confirmations use `role="status"`; failures use `role="alert"`. The confirmation also begins the page title |
| **Other criteria** | | |
| 1.4.4 Resize Text | Met | Sizes are in `rem`; every page was checked at 200%, in Chrome by script and in Safari by hand (issue 34) |
| 1.4.5 Images of Text | Met | Text is real text throughout. The one exception is the team's logo, and the criterion exempts logos |
| 1.4.10 Reflow | Met | No sideways scrolling at 320 pixels on any page |
| 1.4.12 Text Spacing | Met | With wider letter, word and line spacing, nothing is cut off |
| 2.4.2 Page Titled | Met | Every page and every view has its own title; error states begin "Error:" |
| 2.4.4 Link Purpose (In Context) | Met | Link text names where the link goes. The Edit and Delete links on My Notebook also name their artwork |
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

**After** the changes (live site, December 9, 2026, commit `0aeb2d0`):

| Page | W3C checker: errors / warnings / info | WAVE: errors / contrast errors / alerts | PageSpeed, mobile: performance / accessibility / best practices / SEO |
| --- | --- | --- | --- |
| Home | 0 / 0 / 0 | 0 / 0 / 0 | 99 / 100 / 100 / 100 |
| Search results | 0 / 0 / 0 | 0 / 0 / 0 | 100 / 100 / 100 / 100 |
| Artwork | 0 / 0 / 0 | 0 / 0 / 1 | 99 / 100 / 100 / 100 |
| My Notebook | 0 / 0 / 0 | 0 / 0 / 0 | not run |
| Edit note | 0 / 0 / 0 | 0 / 0 / 0 | not run |
| Delete note | 0 / 0 / 0 | 0 / 0 / 0 | not run |
| Explore by Style, Impressionism, on view | 0 / 0 / 0 | 0 / 0 / 0 | not run |
| Explore by Style, Baroque, on view | 0 / 0 / 0 | 0 / 0 / 0 | not run |
| Help | 0 / 0 / 0 | 0 / 0 / 0 | not run |

- The one WAVE alert is "Long alternative text" on the artwork page's main image, which is accepted (issue 32).
- WAVE's own score is 10 out of 10 on all nine pages.
- Home's SEO score rose from 91 to 100 once each page had a description (issue 16).
- PageSpeed was run on the three pages a visitor meets first.

The same commit, on a local copy:

| Check | Result |
| --- | --- |
| W3C checker, same version, on 23 page states, error states included | 0 errors, 0 warnings, 0 info lines |
| axe-core in Chrome, WCAG 2.2 A and AA rules, 29 page states at three widths | No failures |
| Sideways scrolling, target size and text spacing tests | Pass on every page at every width |
| Keyboard walk | "Skip to main content" is the first stop on every page; every stop shows the outline |
| The four task flows, clicked through in Chrome | 17 of 17 steps pass |
| Screenshots of the result pages, My Notebook and Home, before and after the December 7 changes | Identical at all three widths |

**The new header** (this branch, December 14, 2026, commit `a75cfd3`), on a local copy:

| Check | Result |
| --- | --- |
| W3C checker, same version, on 13 page states | 0 errors, 0 warnings, 0 info lines |
| axe-core in Chrome, WCAG 2.2 A and AA rules, 29 page states at three widths | No failures |
| Sideways scrolling and text spacing tests at 1280, 640 and 320 pixels | Pass on every page at every width |
| Keyboard walk | "Skip to main content" is the first stop on every page and Home is the second; every stop shows the outline |
| The four task flows, clicked through in Chrome | 17 of 17 steps pass |
| Lighthouse 13.8, run locally on six pages | Accessibility 100 and SEO 100 on each; no layout shift |
| The header itself | No neighbouring links to the same address; no sideways scrolling down to 256 pixels; if the logo fails to load, its description shows in the same space |

- The target-size test reports the skip link as 1 by 1 pixel while it is hidden. Once it has focus it measures 194 by 49.
- Apart from Lighthouse, these checks were repeated on December 15 on commit `dad3e0c`, after the changes of issue 42, with the same results.

**The site for this branch** (December 15, 2026, commit `dad3e0c`):

| Check | Result |
| --- | --- |
| W3C checker on the nine pages | No errors or warnings on any page |
| WAVE on the nine pages | 0 errors and 0 contrast errors on every page. No alerts on eight pages; one on Artwork, "Long alternative text" (issue 32). WAVE score 10 of 10 on Home and Artwork |
| PageSpeed, mobile, on Home, Search results and Artwork | Accessibility 100, Best Practices 100 and SEO 100 on each; performance close to the earlier figures |
| The header, by hand | One row at full width; the menu drops below the logo as the window narrows, and at 200% and 400% zoom, with no sideways scrolling. The logo is not a link. Hover shows a grey bar, and My Notebook stays marked on the Edit and Delete pages |
| The four task flows, by hand | Save, edit, cancel a delete, delete, and browse by style all pass |
| Errors and unusual input | An empty note, a search with no match, markup typed into the search box and two bad addresses are all handled |
| Keyboard alone | The skip link is the first stop and Home the second; a note was saved without the mouse |
| VoiceOver in Safari | The logo is read as "Chicago Art Scribers, image", the menu as "Main, navigation", and the open page as current; form fields are read with their labels |
| Firefox and Safari | The same results as in Chrome |

The nine pages are those of the "after" table above, which itself describes the earlier header.

WAVE on the live site while the work was under way:

| Date | Page | Errors / contrast errors / alerts | What the alerts were |
| --- | --- | --- | --- |
| December 6 | Home, Search, Explore by Style, My Notebook, Edit note | 0 / 0 / 1 on each | "Redundant link" (issue 29), fixed that night |
| December 6 | Artwork | 0 / 0 / 2 | "Redundant link"; "Long alternative text" (issue 32) |
| December 6 | Help | 0 / 0 / 2 | Two "Redundant link" (issue 29) |
| December 7, afternoon | Search results for "monet" | 0 / 0 / 11 | "Long alternative text" (issue 31) |
| December 7, afternoon | Explore by Style, Baroque, on view | 0 / 0 / 4 | Two "Long alternative text", two "A nearby image has the same alternative text" (issue 31) |
| December 7, evening | Search results for "monet" | 0 / 0 / 0 | None |
| December 7, evening | Explore by Style, Baroque, on view | 0 / 0 / 0 | None |

- The "Possible heading" alert of the "before" run has not returned on any page.
- At 200% zoom the result lists go from three columns to two, and to one at phone width, with nothing cut off.

### Hands-on checks

A third member of the team tested the live site by hand on December 8, 2026, in Safari on macOS. One fault was found and fixed (issue 34). A final pass in three browsers followed on December 9.

#### Keyboard only

**Date:** December 8, 2026  
**Browser:** Safari on macOS

After using **Option + Tab** to navigate to the interactive elements in Safari on Mac, the following actions were completed successfully without using a mouse:

- **Save:** Entered a note, selected a rating, reached the Save button using the keyboard, and submitted with Enter.
- **Edit:** Navigated to Edit note, changed the note and rating using the keyboard, and submitted the changes.
- **Delete:** Navigated to Delete note and completed the confirmation using the keyboard.

**Result:** All three actions passed. Before using Option + Tab, regular Tab navigation did not reach the Save button. That is Safari's own default on macOS, where Tab stops only at text boxes and lists; Option + Tab, or Safari's setting "Press Tab to highlight each item on a webpage", reaches every control. In Chrome, Tab alone reaches every control on every page.

#### Screen reader (VoiceOver)

**Date:** December 8, 2026  
**Browser:** Safari on macOS  
**Screen reader:** Apple VoiceOver

VoiceOver was enabled using Command + Fn + F5. The following pages were checked by navigating through their content using Control + Option + Right Arrow.

| Page | Elements checked | Result |
|---|---|---|
| Home | Site name, navigation links, and main heading | Pass |
| Artwork | Artwork title, artist, image description, and Save a note form | Pass |
| My Notebook | Notebook heading, artwork titles, and Edit and Delete links | Pass |

**Result:** All three pages were read clearly by VoiceOver. No skipped, repeated, or confusing elements were noticed during testing.

#### 200% zoom

**Date:** December 8, 2026  
**Browser:** Safari on macOS

The following pages were tested at 200% browser zoom.

| Page | Result |
|---|---|
| Home | Pass |
| My Notebook | Pass |
| Artwork | Pass |
| Search results | Pass |
| Explore by Style (Impressionism, on view) | Pass |
| Help | Pass |

**Result:** All tested pages remained usable at 200% zoom without horizontal scrolling, clipped content, or overlapping text, buttons, or links. The first pass found the step numbers on Help partly cut off (issue 34); the table shows the result after the fix.

#### Form and search input

**Date:** December 8, 2026

The following input cases were tested:

| Test | Result |
|---|---|
| Note containing only spaces | Pass: rejected |
| Longer note with punctuation, accented characters, and emoji | Pass: saved and displayed correctly |
| Search with no matching results | Pass: helpful no-results message displayed |
| Search using an accented character (Cézanne) | Pass: results displayed correctly |

**Result:** The app handled all tested inputs as expected.

#### Final pass, December 9

| Browser | What was done | Result |
| --- | --- | --- |
| Chrome | With the keyboard alone: the skip link; a search; a save that fails and then succeeds; an edit that fails and then succeeds; "Keep this note" and "Delete this note"; the Back button after a delete; Explore by Style with the on-view box; scrolling the data box | Pass |
| Safari with VoiceOver | Landmarks and headings from the rotor; the open page announced in the menu; the summary and the field's message after a failed save; "Note saved."; the Delete page | Pass |
| Firefox | Save, edit and delete; Help and My Notebook with only the text enlarged | Pass |
| Chrome, local copy with the network off | Search, Explore by Style and saving a note while the museum cannot be reached: each shows its message, and the unsaved note is kept | Pass |

### Semantics and ARIA

Native HTML does most of the work: `<header>`, `<nav>`, `<main>` and `<footer>`; one `<h1>` per page; lists for menus, results and notes; a description list for an artwork's facts; a `<label>` for every field; a `<button>` for every action; and `<details>` with `<summary>` for the section that opens and closes. Two small uses of plain HTML stand in for ARIA: thumbnails in lists have an empty `alt`, so a screen reader passes over them and reads each title once; and the Edit and Delete links on My Notebook end with a few words hidden from sight ("for Nighthawks") where an `aria-label` would have replaced the visible words.

ARIA is used in nine places, each where HTML alone has no way to say the same thing. No role repeats what an element already is.

| ARIA | Where | Why it is needed |
| --- | --- | --- |
| `aria-label="Main"` | The menu's `<nav>` | Gives the landmark a name |
| `aria-current` | The menu link for the open page (`"page"`), and the My Notebook link on pages inside it (`"true"`) | HTML cannot mark a link as the current one |
| `role="status"` | The confirmation after a note is saved, changed or deleted | Marks it as a status message for screen readers, without moving focus |
| `role="alert"` | The messages shown when the museum does not answer, and the summary above a form that failed a check | Marks them as urgent |
| `role="search"` | The search form | Makes the form a search landmark. The newer `<search>` element does the same but is not yet known to every browser and screen reader |
| `aria-labelledby` | The "Save a note" section | Names the section by its own visible heading |
| `role="region"`, `aria-label`, `tabindex="0"` | The scrolling data box on the artwork page | A box that scrolls must take keyboard focus, and a focusable box needs a role and a name |
| `aria-invalid` | A note or rating field that failed its check | HTML has no attribute for a value the server refused |
| `aria-describedby` | The note field (its help line and, after a failed check, its message) and the rating list (its message) | Ties each message to its field, so it is read out with the field's label |

## Development

### Requirements
- Node.js 26 (the version the hosted site ran; `package.json` names it)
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
| `assets/` | Static files: the site icon, and the folders `css/` and `images/`. The team's logo is `images/chicago-art-scribers-logo.svg` |

The `hbs` package wraps every page in `views/layout.hbs` automatically.

When a route renders a page, pass named values only, for example `res.render("delete-note", { title: "Delete note", note: noteForPage(note) })`. Never pass `req.body` or `req.query` whole.

### Database
Saved notes reside in `notebook.db`, a SQLite file in the project folder. The app creates the `notes` table at startup if it is missing.

- `npm run reset-db` removes every note and restores three sample notes.
- Saving, editing or deleting a note while testing changes `notebook.db`, so Git lists it as modified. Run `git restore notebook.db` to discard those test changes before committing other work.


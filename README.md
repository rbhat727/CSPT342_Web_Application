# The Art Institute of Chicago Gallery Notebook

**Live site:** https://gallery-notebook-b73d75302f22.herokuapp.com/

The site is hosted on Heroku. Notes saved on the live site reset whenever the app restarts.

## Team

**Team name:** Chicago Art Scribers

**Members:** Daniel R., Yvonne Flores-Garcia, Riddik Bhat

## Application Name
The Art Institute of Chicago Gallery Notebook

## Application Description

Ever leave a museum full of wonderful thoughts, only to struggle to remember them later? The Art Institute of Chicago Gallery Notebook app helps you capture what catches your eye and what you think about it — right there in the gallery.

Start on the Home page, where you’ll find a featured artwork. From there, head to Search to find a specific piece in the Art Institute of Chicago’s collection, or visit the Explore by Style page. Select an artwork to open its Artwork Detail page, where you can view a large image and learn about the artist, date, medium, and credit line. As you explore, save the work to My Notebook with a note while your impressions are fresh. When you’re back home, open My Notebook to revisit the works you saved and the notes you made in the gallery. It’s an easy way to hold on to the details, impressions, and ideas you gathered during your museum visit.

## Need and Purpose

A museum visit can spark ideas, but those thoughts are easy to lose once you leave. The Art Institute’s website lets visitors explore its collection, but offers no way to preserve personal reflections. General note-taking apps, meanwhile, often lack the images and details that make each artwork memorable. The Gallery Notebook brings it all together, helping visitors remember which artworks caught their attention — and why.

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
| Help | `/help` | Read how to find artworks and keep notes, what to expect from saved notes on the live site, and how to use the site with a keyboard |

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

## Development

### Requirements
- Node.js 20.17 or newer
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
| POST | `/collection` | Saves a note about an artwork | Form fields `artworkId`, `note`, `rating` | Art Institute API, `createNote` (Create) |
| GET | `/collection/:id/edit` | Shows the form for editing one note | Note id in the address | `getNoteById` (Retrieve) |
| POST | `/collection/:id/edit` | Updates a note | Note id in the address; form fields `note`, `rating` | `updateNote` (Update) |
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
| `assets/` | Static files, in `css/` and `images/` |

The `hbs` package wraps every page in `views/layout.hbs` automatically.

When a route renders a page, pass named values only, for example `res.render('edit-note', { noteText: req.body.note })`. Never pass `req.body` or `req.query` whole.

### Database
Saved notes live in `notebook.db`, a SQLite file in the project folder. The app creates the `notes` table at startup if it is missing.

- `npm run reset-db` removes every note and restores three sample notes.
- Saving, editing or deleting a note while testing changes `notebook.db`, so Git lists it as modified. Run `git restore notebook.db` to discard those test changes before committing other work.


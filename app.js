// The Art Institute of Chicago Gallery Notebook
// Main application file: configuration, middleware and routes.

const fs = require("fs");
const path = require("path");
const express = require("express");
const hbs = require("hbs");

// Accounts: sessions remember who is logged in, Passport checks a username
// and password, and bcrypt turns a password into a hash for safe keeping.
const session = require("express-session");
const MemoryStore = require("memorystore")(session);
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");

// Our own database functions (see database.js).
const db = require("./database");

const app = express();

// Use the port the host provides (Heroku sets PORT); fall back to 3000 locally.
const port = process.env.PORT || 3000;

/* ---------- Middleware and configuration ---------- */

// Static files (CSS, images) are served from the assets folder.
// Example: assets/css/styles.css is available at /css/styles.css
app.use(express.static(path.join(__dirname, "assets")));

// View templating engine: Handlebars (hbs). Templates live in the views folder.
// views/layout.hbs is applied to every page automatically.
// Team rule: give res.render() named values only, for example
//   res.render('edit', { note: req.body.note })
// and never a whole object from the user, such as req.body or req.query.
// hbs reads its own settings from that same object, so a visitor could
// otherwise change how a page is built.
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "hbs");

// A partial is a piece of a page kept in its own file so that several pages
// can share it. The note fields are written once, in
// views/partials/note-fields.hbs, and a page includes them with
// {{> note-fields}}.
hbs.registerPartial(
	"note-fields",
	fs.readFileSync(
		path.join(__dirname, "views", "partials", "note-fields.hbs"),
		"utf8",
	),
);

// parse application/json
app.use(express.json());

// For parsing application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// A form request can arrive with nothing in it. Give the routes an empty
// object to read in that case, so they answer with their own messages.
app.use((req, res, next) => {
	if (req.body === undefined) {
		req.body = {};
	}
	next();
});

/* ---------- Sessions and Passport ---------- */

// Heroku sets NODE_ENV to "production"; on our own computers it is not set.
const inProduction = process.env.NODE_ENV === "production";

// The session secret signs the cookie so that a visitor cannot forge one. On
// the hosted site it comes from a setting (SESSION_SECRET) and is never
// written in the code. On our own computers a fixed stand-in is enough.
const sessionSecret =
	process.env.SESSION_SECRET ||
	(inProduction ? "" : "for-development-only-not-a-secret");

if (!sessionSecret) {
	console.error("SESSION_SECRET is not set. The app cannot start without it.");
	process.exit(1);
}

// Heroku passes each request through its own router before it reaches us.
// This tells Express to trust what that router says about the connection, so
// the "secure" cookie below is sent over https.
if (inProduction) {
	app.set("trust proxy", 1);
}

// A session is a small record kept on the server for each visitor. The
// browser holds only a signed cookie with the record's id.
//   httpOnly  scripts on the page cannot read the cookie
//   sameSite  the cookie is not sent with form posts from other websites
//   secure    on the hosted site, the cookie travels only over https
// Sessions are kept in memory, so everyone is logged out when the app restarts.
app.use(
	session({
		name: "notebook.sid",
		secret: sessionSecret,
		resave: false,
		saveUninitialized: false,
		store: new MemoryStore({ checkPeriod: 24 * 60 * 60 * 1000 }),
		cookie: {
			httpOnly: true,
			sameSite: "lax",
			secure: inProduction,
			maxAge: 7 * 24 * 60 * 60 * 1000,
		},
	}),
);

app.use(passport.initialize());
app.use(passport.session());

// How Passport checks a username and password (its "local" strategy).
// done(null, user) means the visitor is who they say; done(null, false)
// means the name or the password did not match.
passport.use(
	new LocalStrategy(async (username, password, done) => {
		try {
			// Accept the two values only as ordinary text.
			if (typeof username !== "string" || typeof password !== "string") {
				return done(null, false);
			}

			const user = await db.getUserByUsername(username.trim());

			if (!user) {
				return done(null, false);
			}

			// bcrypt hashes the typed password the same way and compares.
			const matches = await bcrypt.compare(password, user.password_hash);
			return done(null, matches ? user : false);
		} catch (error) {
			return done(error);
		}
	}),
);

// What is kept in the session: only the user's id.
passport.serializeUser((user, done) => {
	done(null, user.id);
});

// On each later request, turn that id back into the user. If the account no
// longer exists, the visitor is treated as logged out.
passport.deserializeUser(async (id, done) => {
	try {
		const user = await db.getUserById(id);
		done(null, user || false);
	} catch (error) {
		done(error);
	}
});

// Let every page know who is logged in, so the menu can show the right links.
// A page built for a logged-in user carries that user's name, and sometimes
// their notes. "no-store" tells the browser not to keep a copy, so the Back
// button cannot show the page again after the user has logged out.
app.use((req, res, next) => {
	res.locals.currentUser = req.user ? { username: req.user.username } : null;
	if (req.user) {
		res.set("Cache-Control", "no-store");
	}
	next();
});

// Tell the layout which menu item belongs to the page being shown, so the
// menu can mark it. "notebookSection" covers pages inside My Notebook, such
// as the edit form. An address works with or without a final slash, so the
// slash is set aside before comparing. The Save form also sends its note to
// /collection, and the page that comes back from it is not My Notebook, so
// that item is marked only when the page was asked for in the ordinary way.
app.use((req, res, next) => {
	const page = req.path.replace(/\/+$/, "") || "/";
	res.locals.nav = {
		home: page === "/",
		search: page === "/search",
		styles: page === "/styles",
		notebook: page === "/collection" && req.method === "GET",
		notebookSection: page.startsWith("/collection/"),
		help: page === "/help",
		login: page === "/login",
		register: page === "/register",
	};
	next();
});

// When a route answers with JSON, indent it so that people can read it.
app.set("json spaces", 2);

/* ---------- Art Institute of Chicago API settings ---------- */

// Base address of the museum's public API. No key or account is needed.
const API_BASE = "https://api.artic.edu/api/v1";

// The museum asks each app to identify itself with this courtesy header.
const API_HEADERS = {
	"AIC-User-Agent":
		"art-institute-gallery-notebook (https://github.com/rbhat727/CSPT342_Web_Application)",
};

// A search returns very few fields unless we name the ones we want.
const SEARCH_FIELDS = "id,title,artist_title,date_display,image_id,thumbnail";

// Fields we ask for when fetching one artwork for its own page.
const ARTWORK_FIELDS =
	"id,title,artist_display,artist_title,date_display,medium_display,credit_line,image_id,thumbnail,is_on_view,gallery_title";

// The museum's own website, used to link to an artwork's official page.
const MUSEUM_SITE = "https://www.artic.edu";

const RESULTS_PER_PAGE = 12;

// Widest image shown on an artwork page. The museum prefers this size.
const DETAIL_IMAGE_WIDTH = 843;

// Longest search we accept. The search box has the same limit.
const MAX_QUERY_LENGTH = 100;

// Longest note we accept. The note boxes have the same limit.
const MAX_NOTE_LENGTH = 1000;

// Limits for a new account. bcrypt reads only the first 72 bytes of a
// password, so a longer one is refused rather than silently cut short.
const MIN_USERNAME_LENGTH = 3;
const MAX_USERNAME_LENGTH = 30;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 72;

// The demo account made by reset-db.js. Its name and password are public.
const DEMO_ACCOUNT = { username: "demo", password: "gallery-demo" };

// Base address for artwork images. Every API response includes the current
// value, so we update this whenever we hear from the API.
let iiifBase = "https://www.artic.edu/iiif/2";

// Remember the image base address whenever a museum response includes one.
function rememberImageBase(result) {
	if (result.config && result.config.iiif_url) {
		iiifBase = result.config.iiif_url;
	}
}

// Build the address of an artwork image from its image_id.
// Artworks without an image get our placeholder instead.
function buildImageUrl(imageId, width) {
	if (!imageId) {
		return "/images/no-image.svg";
	}
	return `${iiifBase}/${imageId}/full/${width},/0/default.jpg`;
}

// Turn the database's timestamp ("2026-11-26 09:15:00", in UTC)
// into a readable date such as "November 26, 2026".
// The date is given in Chicago time wherever the server runs, so a note
// saved in the evening is not shown under the next day's date.
function formatDate(timestamp) {
	const date = new Date(timestamp.replace(" ", "T") + "Z");
	return date.toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
		timeZone: "America/Chicago",
	});
}

// Work out the size of the large image for one artwork: 843 pixels wide, or
// the original's width if that is smaller. The height keeps the same shape.
// Used by the artwork page and by the JSON route.
function detailImageSize(artwork) {
	const original = artwork.thumbnail || {};
	if (original.width && original.height) {
		const width = Math.min(DETAIL_IMAGE_WIDTH, original.width);
		const height = Math.round((width * original.height) / original.width);
		return { width, height };
	}
	return { width: DETAIL_IMAGE_WIDTH, height: null };
}

// An artwork id in an address must be a whole number of 1 to 9 digits.
function isValidArtworkId(id) {
	return /^[0-9]{1,9}$/.test(id);
}

// Fetch one artwork from the museum's API.
// Resolves with the artwork's data, or with null when the museum has no
// artwork with that id. Throws an error when the museum cannot be reached
// or answers with a failure, so the calling route can show a message.
async function fetchArtwork(id) {
	const params = new URLSearchParams({ fields: ARTWORK_FIELDS });

	const response = await fetch(`${API_BASE}/artworks/${id}?${params}`, {
		headers: API_HEADERS,
		signal: AbortSignal.timeout(10000),
	});

	// The museum answers 404 for an id it does not know.
	if (response.status === 404) {
		return null;
	}

	if (!response.ok) {
		throw new Error(
			`Art Institute API answered with status ${response.status}`,
		);
	}

	const result = await response.json();
	rememberImageBase(result);
	return result.data;
}

// Short confirmations shown on My Notebook after a note is saved, changed or
// deleted. The word arrives in the address, for example
// /collection?status=saved
const NOTICES = {
	saved: "Note saved.",
	updated: "Note updated.",
	deleted: "Note deleted.",
};

// Look up the confirmation for the word in the address. Anything that is not
// one of the three words above gives no message.
function noticeFor(status) {
	if (typeof status === "string" && Object.hasOwn(NOTICES, status)) {
		return NOTICES[status];
	}
	return undefined;
}

// Prepare one artwork from the museum for the artwork page. Used when the
// page is first shown and when the Save form comes back with a mistake.
function artworkForPage(artwork) {
	// Telling the browser the image's size in advance stops the page from
	// jumping when the image arrives.
	const imageSize = detailImageSize(artwork);
	const original = artwork.thumbnail || {};

	// Where the work is in the building, if it is on display.
	let onViewText = "Not currently on view";
	if (artwork.is_on_view) {
		onViewText = artwork.gallery_title
			? `On view in ${artwork.gallery_title}`
			: "On view";
	}

	return {
		id: artwork.id,
		title: artwork.title,
		// The artist text can run over several lines (name, then nationality and dates).
		artistLines: (artwork.artist_display || "Artist unknown").split("\n"),
		date: artwork.date_display,
		medium: artwork.medium_display,
		creditLine: artwork.credit_line,
		onViewText,
		imageUrl: buildImageUrl(artwork.image_id, imageSize.width),
		imageWidth: imageSize.width,
		imageHeight: imageSize.height,
		altText: original.alt_text || artwork.title,
		museumUrl: `${MUSEUM_SITE}/artworks/${artwork.id}`,
	};
}

// Check the note and the rating that arrive from a note form.
// Gives back the tidied values and, for each field that failed its check,
// a message to show beside that field. When "errors" is empty, all is well.
function checkNoteForm(body) {
	const errors = {};

	// A browser sends each line break as two characters but counts it as one
	// against the box's limit, so line breaks are made single before counting.
	const note =
		typeof body.note === "string"
			? body.note.replace(/\r\n?/g, "\n").trim()
			: "";

	if (note === "") {
		errors.note = "Write a note before saving.";
	} else if (note.length > MAX_NOTE_LENGTH) {
		// toLocaleString writes 1000 as "1,000", matching the help line under the box.
		errors.note = `This note has ${note.length.toLocaleString("en-US")} characters. Shorten it to ${MAX_NOTE_LENGTH.toLocaleString("en-US")} or fewer.`;
	}

	// The rating is optional: nothing chosen is stored as "not rated".
	const ratingText = typeof body.rating === "string" ? body.rating.trim() : "";
	let rating = null;

	if (ratingText !== "") {
		rating = Number(ratingText);

		if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
			rating = null;
			errors.rating = "Choose a rating from 1 to 5 stars, or No rating.";
		}
	}

	return { note, rating, errors };
}

// The choices in the rating list, with the visitor's own choice marked so
// that it is still selected when a form is shown again.
function ratingOptions(selected) {
	const labels = [
		"No rating",
		"1 star",
		"2 stars",
		"3 stars",
		"4 stars",
		"5 stars",
	];
	return labels.map((label, stars) => ({
		value: stars === 0 ? "" : String(stars),
		label,
		selected: stars === (selected || 0),
	}));
}

// What a note form shows: the text typed so far, the rating list, and any
// messages. The first field with a mistake is the one that takes focus.
function noteFormValues(checked) {
	const errors = checked ? checked.errors : {};
	return {
		note: checked ? checked.note : "",
		ratingOptions: ratingOptions(checked ? checked.rating : null),
		noteError: errors.note,
		ratingError: errors.rating,
		hasErrors: Boolean(errors.note || errors.rating),
		focusRating: Boolean(errors.rating && !errors.note),
	};
}

// Prepare one saved note from the database for a page. Used by My Notebook
// and by the page that asks before a note is deleted.
function noteForPage(row) {
	return {
		id: row.id,
		artworkId: row.artwork_id,
		title: row.title,
		artist: row.artist || "Artist unknown",
		note: row.note,
		ratingText: row.rating ? `Rating: ${row.rating} of 5` : "Not rated",
		savedOn: formatDate(row.created_at),
		imageUrl: buildImageUrl(row.image_id, 400),
	};
}

// Show the "Page not found" page. Used by several routes.
function renderNotFound(res) {
	res.status(404).render("404", { title: "Page not found" });
}

// Check the username and password that arrive from the Register form.
// Gives back the tidied username and a message for each field that failed.
function checkRegisterForm(body) {
	const errors = {};
	const username =
		typeof body.username === "string" ? body.username.trim() : "";
	const password = typeof body.password === "string" ? body.password : "";

	if (
		username.length < MIN_USERNAME_LENGTH ||
		username.length > MAX_USERNAME_LENGTH
	) {
		errors.username = `Choose a username of ${MIN_USERNAME_LENGTH} to ${MAX_USERNAME_LENGTH} characters.`;
	} else if (!/^[A-Za-z0-9._-]+$/.test(username)) {
		errors.username =
			"Use only letters, numbers, periods, hyphens and underscores.";
	}

	if (password.length < MIN_PASSWORD_LENGTH) {
		errors.password = `Choose a password of at least ${MIN_PASSWORD_LENGTH} characters.`;
	} else if (Buffer.byteLength(password, "utf8") > MAX_PASSWORD_LENGTH) {
		errors.password = `That password is too long. Choose a shorter one: ${MAX_PASSWORD_LENGTH} plain characters at most, fewer with accents or emoji.`;
	}

	return { username, password, errors };
}

// Where to send a visitor after logging in. The Log in page can be handed an
// address to return to (for example the artwork they were looking at). Only
// an address inside this site is accepted, so the form cannot be used to send
// someone to another website.
function safeReturnPath(value) {
	if (
		typeof value === "string" &&
		value.length <= 200 &&
		/^\/[A-Za-z0-9/_?=&%.-]*$/.test(value) &&
		!value.startsWith("//")
	) {
		return value;
	}
	return "/collection";
}

// Guard for pages that need an account. A logged-in visitor passes straight
// through. Anyone else is sent to the Log in page, which brings them back to
// the page they asked for once they have logged in.
function requireLogin(req, res, next) {
	if (req.isAuthenticated()) {
		return next();
	}

	if (req.method === "GET") {
		return res.redirect(`/login?next=${encodeURIComponent(req.originalUrl)}`);
	}

	res.redirect("/login");
}

// Log a visitor in. Passport's req.login() takes a callback; this wraps it in
// a Promise so that routes can use "await".
function logIn(req, user) {
	return new Promise((resolve, reject) => {
		req.login(user, (error) => (error ? reject(error) : resolve()));
	});
}

/* ---------- Routes ---------- */

// Home page
app.get("/", (req, res) => {
	res.render("home", { title: "Home" });
});

// Help: how to use the site, and what to expect from it.
app.get("/help", (req, res) => {
	res.render("help", { title: "Help" });
});

// Search the museum's collection.
// The search term arrives in the address, for example /search?q=monet
app.get("/search", async (req, res) => {
	// Accept the search term only as ordinary text, tidy it and cap its length.
	const typed = typeof req.query.q === "string" ? req.query.q : "";
	const query = typed.trim().slice(0, MAX_QUERY_LENGTH);

	// No search term yet: show the empty form and do not call the API.
	if (!query) {
		return res.render("search", { title: "Search" });
	}

	try {
		// "q" ranks artworks by relevance, but on its own it never returns an
		// empty list: when nothing matches, the museum's best-known works come
		// back instead. The second parameter keeps only artworks that really
		// contain the search words, so a search with no match returns nothing.
		const params = new URLSearchParams({
			q: query,
			"query[simple_query_string][query]": query,
			limit: RESULTS_PER_PAGE,
			fields: SEARCH_FIELDS,
		});

		// Call the external REST API and wait for its answer (at most 10 seconds).
		const response = await fetch(`${API_BASE}/artworks/search?${params}`, {
			headers: API_HEADERS,
			signal: AbortSignal.timeout(10000),
		});

		if (!response.ok) {
			throw new Error(
				`Art Institute API answered with status ${response.status}`,
			);
		}

		const result = await response.json();

		rememberImageBase(result);

		// Keep only what the page needs, under simple names.
		const artworks = result.data.map((artwork) => ({
			id: artwork.id,
			title: artwork.title,
			artist: artwork.artist_title || "Artist unknown",
			date: artwork.date_display,
			imageUrl: buildImageUrl(artwork.image_id, 400),
		}));

		// Say how many works matched, for example "Showing 12 of 155 works".
		const total = result.pagination ? result.pagination.total : null;
		let countText = "";
		if (Number.isInteger(total) && total > artworks.length) {
			countText = `Showing ${artworks.length} of ${total.toLocaleString("en-US")} works`;
		} else if (artworks.length === 1) {
			countText = "1 work found";
		} else if (artworks.length > 1) {
			countText = `${artworks.length} works found`;
		}

		res.render("search", {
			title: `Search: ${query}`,
			query,
			artworks,
			countText,
			noResults: artworks.length === 0,
		});
	} catch (error) {
		// The API was unreachable, too slow, or returned an error.
		console.error("Search failed:", error.message);
		res
			.status(502)
			.render("search", { title: "Error: Search", query, apiError: true });
	}
});

// Artwork page: one work from the museum, chosen by the id in the address.
// Example: /artwork/111628
app.get("/artwork/:id", async (req, res) => {
	const id = req.params.id;

	// Anything that is not a plain number cannot be an artwork.
	if (!isValidArtworkId(id)) {
		return renderNotFound(res);
	}

	let artwork;
	try {
		artwork = await fetchArtwork(id);
	} catch (error) {
		// The API was unreachable, too slow, or returned an error.
		console.error("Artwork lookup failed:", error.message);
		return res.status(502).render("artwork", {
			title: "Error: Artwork unavailable",
			apiError: true,
		});
	}

	// The museum has no artwork with this id.
	if (!artwork) {
		return renderNotFound(res);
	}

	res.render("artwork", {
		title: artwork.title,
		artwork: artworkForPage(artwork),
		form: noteFormValues(),
	});
});

// Artwork data as JSON: the museum's record for one work, sent as data
// rather than as a page. Example: /api/artworks/111628
app.get("/api/artworks/:id", async (req, res) => {
	const id = req.params.id;

	// This route always answers in JSON, including when something is wrong.
	if (!isValidArtworkId(id)) {
		return res.status(404).json({ error: "Artwork not found" });
	}

	let artwork;
	try {
		artwork = await fetchArtwork(id);
	} catch (error) {
		// The API was unreachable, too slow, or returned an error.
		console.error("Artwork lookup failed:", error.message);
		return res.status(502).json({
			error: "The museum is not responding. Please try again in a moment.",
		});
	}

	if (!artwork) {
		return res.status(404).json({ error: "Artwork not found" });
	}

	// Send the museum's record as it arrived, with its own field names,
	// and add one field of ours: the address of the image (or null if none).
	artwork.image_url = artwork.image_id
		? buildImageUrl(artwork.image_id, detailImageSize(artwork).width)
		: null;

	res.json(artwork);
});

/* ---------- Accounts: register, log in, log out ---------- */

// The Register form.
app.get("/register", (req, res) => {
	if (req.isAuthenticated()) {
		return res.redirect("/collection");
	}

	res.render("register", { title: "Register", form: {} });
});

// The Register form sends the new username and password here. The password
// is hashed before it is stored, the new user is logged in at once, and the
// Welcome page opens.
app.post("/register", async (req, res, next) => {
	try {
		const checked = checkRegisterForm(req.body);

		// A name that passed its checks must also be free.
		if (!checked.errors.username) {
			const taken = await db.getUserByUsername(checked.username);
			if (taken) {
				checked.errors.username = "That username is taken. Choose another.";
			}
		}

		// Something needs correcting: show the form again. The username is put
		// back; the password never is.
		if (checked.errors.username || checked.errors.password) {
			return res.status(400).render("register", {
				title: "Error: Register",
				form: {
					username: checked.username,
					usernameError: checked.errors.username,
					passwordError: checked.errors.password,
					focusPassword: Boolean(
						checked.errors.password && !checked.errors.username,
					),
				},
			});
		}

		// 10 is the "cost": how much work bcrypt does to make the hash. More
		// work makes stolen hashes slower to guess.
		const passwordHash = await bcrypt.hash(checked.password, 10);
		const created = await db.createUser(checked.username, passwordHash);

		await logIn(req, { id: created.id, username: checked.username });

		res.redirect("/welcome");
	} catch (error) {
		next(error);
	}
});

// The Welcome page, shown once a new account has been made. It leads into
// My Notebook, the user's own page.
app.get("/welcome", requireLogin, (req, res) => {
	res.render("welcome", { title: "Welcome", username: req.user.username });
});

// The Log in form. "next" is the page to return to afterwards, if any.
app.get("/login", (req, res) => {
	const returnPath = safeReturnPath(req.query.next);

	if (req.isAuthenticated()) {
		return res.redirect(returnPath);
	}

	res.render("login", {
		title: "Log in",
		returnPath,
		// Say why the page appeared when the visitor was sent here by a link
		// to a page that needs an account.
		sentHere: typeof req.query.next === "string",
		demo: DEMO_ACCOUNT,
		form: {},
	});
});

// The Log in form sends the username and password here. Passport checks
// them with the strategy defined near the top of this file.
app.post("/login", (req, res, next) => {
	const returnPath = safeReturnPath(req.body.next);
	const typedName =
		typeof req.body.username === "string" ? req.body.username.trim() : "";

	passport.authenticate("local", async (error, user) => {
		try {
			if (error) {
				throw error;
			}

			// No match. The message does not say which of the two was wrong, so
			// it cannot be used to find out which usernames exist.
			if (!user) {
				return res.status(401).render("login", {
					title: "Error: Log in",
					returnPath,
					demo: DEMO_ACCOUNT,
					form: {
						username: typedName.slice(0, MAX_USERNAME_LENGTH),
						error:
							"That username and password do not match. Check both and try again.",
					},
				});
			}

			await logIn(req, user);
			res.redirect(returnPath);
		} catch (failure) {
			next(failure);
		}
	})(req, res, next);
});

// Log out. This is a POST, sent by the button in the menu, because a link
// must never change anything. The visitor is then sent to a page that says
// they are logged out.
app.post("/logout", (req, res, next) => {
	req.logout((error) => {
		if (error) {
			return next(error);
		}
		res.redirect("/logged-out");
	});
});

// The page shown after logging out.
app.get("/logged-out", (req, res) => {
	if (req.isAuthenticated()) {
		return res.redirect("/collection");
	}

	res.render("logged-out", {
		title: "Logged out",
		notice: "You are logged out.",
	});
});

// My Notebook: list the logged-in user's saved notes (the RETRIEVE part of
// CRUD). This is each user's own page; nobody else can see it.
app.get("/collection", requireLogin, async (req, res) => {
	const rows = await db.getNotesByUser(req.user.id);
	const notice = noticeFor(req.query.status);

	res.render("notebook", {
		// A confirmation leads the page title as well, so it is the first thing
		// a screen reader says when the page opens: "Note saved: My Notebook".
		title: notice ? `${notice.replace(/\.$/, "")}: My Notebook` : "My Notebook",
		notes: rows.map(noteForPage),
		notice,
		username: req.user.username,
	});
});

/* ---------- Module C: Save a note ---------- */
// The Save form on an artwork page sends the note here (the CREATE part of
// CRUD). A note that passes its checks is stored, and My Notebook opens with
// a confirmation. Otherwise the visitor gets the form back with the note
// still in it and a message beside the field that needs attention.
app.post("/collection", async (req, res, next) => {
	try {
		// Which artwork the note is for. The form carries the id in a hidden field.
		const artworkId =
			typeof req.body.artworkId === "string" ? req.body.artworkId.trim() : "";

		const checked = checkNoteForm(req.body);

		// Saving needs an account. A visitor whose session ended while they were
		// writing is shown what they wrote, so it is not lost, and a way to log
		// in and return to the artwork.
		if (!req.isAuthenticated()) {
			return res.status(401).render("note-not-saved", {
				title: "Error: Note not saved",
				needLogin: true,
				loginLink: isValidArtworkId(artworkId)
					? `/login?next=${encodeURIComponent(`/artwork/${artworkId}`)}`
					: "/login",
				form: noteFormValues(checked),
			});
		}

		// Without a usable artwork id there is no page to return to.
		if (!isValidArtworkId(artworkId)) {
			return res.status(400).render("note-not-saved", {
				title: "Error: Note not saved",
				noArtwork: true,
				form: noteFormValues(checked),
			});
		}

		// Get the artwork information from the museum, not from user input.
		let artwork;
		try {
			artwork = await fetchArtwork(artworkId);
		} catch (error) {
			// The museum was unreachable, too slow, or returned an error. Keep
			// the note on the page so the visitor can try again without retyping.
			console.error("Artwork lookup failed while saving:", error.message);
			return res.status(502).render("note-not-saved", {
				title: "Error: Note not saved",
				artworkId,
				form: noteFormValues(checked),
			});
		}

		// The museum has no artwork with this id.
		if (!artwork) {
			return renderNotFound(res);
		}

		// Something in the form needs correcting: show the artwork page again.
		if (checked.errors.note || checked.errors.rating) {
			return res.status(400).render("artwork", {
				title: `Error: ${artwork.title}`,
				artwork: artworkForPage(artwork),
				form: noteFormValues(checked),
			});
		}

		// Save the note using our existing database function.
		await db.createNote({
			userId: req.user.id,
			artworkId: artwork.id,
			title: artwork.title,
			artist: artwork.artist_title || "Artist unknown",
			imageId: artwork.image_id || null,
			note: checked.note,
			rating: checked.rating,
		});

		// Show the updated notebook.
		res.redirect("/collection?status=saved");
	} catch (error) {
		next(error);
	}
});

/* ---------- Module D: Change a note ---------- */
// The edit form for one saved note, with the note's present text and rating
// already filled in.
app.get("/collection/:id/edit", requireLogin, async (req, res, next) => {
	try {
		const id = req.params.id;

		if (!/^\d+$/.test(id)) {
			return renderNotFound(res);
		}

		const note = await db.getNoteById(id, req.user.id);

		if (!note) {
			return renderNotFound(res);
		}

		res.render("edit-note", {
			title: "Edit note",
			noteId: note.id,
			artworkTitle: note.title,
			form: noteFormValues({
				note: note.note,
				rating: note.rating,
				errors: {},
			}),
		});
	} catch (error) {
		next(error);
	}
});

// The edit form sends its changes here (the UPDATE part of CRUD). The same
// checks apply as when a note is first saved. If one fails, the form comes
// back with the visitor's text still in it and a message beside the field.
app.post("/collection/:id/edit", requireLogin, async (req, res, next) => {
	try {
		const id = req.params.id;

		if (!/^\d+$/.test(id)) {
			return renderNotFound(res);
		}

		// Make sure this note exists and belongs to this user.
		const existingNote = await db.getNoteById(id, req.user.id);

		if (!existingNote) {
			return renderNotFound(res);
		}

		const checked = checkNoteForm(req.body);

		// Something in the form needs correcting: show the form again.
		if (checked.errors.note || checked.errors.rating) {
			return res.status(400).render("edit-note", {
				title: "Error: Edit note",
				noteId: existingNote.id,
				artworkTitle: existingNote.title,
				form: noteFormValues(checked),
			});
		}

		// Update the note in SQLite.
		await db.updateNote(id, req.user.id, checked.note, checked.rating);

		res.redirect("/collection?status=updated");
	} catch (error) {
		next(error);
	}
});

/* ---------- Module E: Delete a note ---------- */
// Deleting takes two steps, because a deleted note cannot be brought back.
// This first step shows the note and asks the visitor to confirm.
app.get("/collection/:id/delete", requireLogin, async (req, res, next) => {
	try {
		const id = req.params.id;

		if (!/^\d+$/.test(id)) {
			return renderNotFound(res);
		}

		const note = await db.getNoteById(id, req.user.id);

		if (!note) {
			return renderNotFound(res);
		}

		res.render("delete-note", {
			title: "Delete note",
			note: noteForPage(note),
		});
	} catch (error) {
		next(error);
	}
});

// The second step: the button on the confirmation page sends the request
// here, and the note is removed (the DELETE part of CRUD).
app.post("/collection/:id/delete", requireLogin, async (req, res, next) => {
	try {
		const id = req.params.id;

		if (!/^\d+$/.test(id)) {
			return renderNotFound(res);
		}

		// Check that the note exists and belongs to this user before deleting it.
		const note = await db.getNoteById(id, req.user.id);

		if (!note) {
			return renderNotFound(res);
		}

		await db.deleteNote(id, req.user.id);

		res.redirect("/collection?status=deleted");
	} catch (error) {
		next(error);
	}
});

//Explore by Style Page
// Curated art movements available on the Explore by Style page.
const ART_STYLES = [
	"Impressionism",
	"Surrealism",
	"Cubism",
	"Modernism",
	"Realism",
	"Pop Art",
	"Abstract",
	"Renaissance",
	"Baroque",
	"19th Century",
	"Roman",
];

// Explore by Style: browse artworks matching a selected artistic movement.
// Example: /styles?style=Impressionism
app.get("/styles", async (req, res) => {
	const rawStyle =
		typeof req.query.style === "string" ? req.query.style.trim() : "";
	const onlyOnView = req.query.onView === "1";

	// Only allow styles from our curated list so invalid query strings are ignored safely.
	const selectedStyle =
		ART_STYLES.find((s) => s.toLowerCase() === rawStyle.toLowerCase()) || "";

	// Build dropdown/button options with a flag so Handlebars knows which one is active.
	const styleOptions = ART_STYLES.map((name) => ({
		name,
		selected: name === selectedStyle,
	}));

	// No style chosen yet: render the page with style choices and no API call.
	if (!selectedStyle) {
		return res.render("styles", {
			title: "Explore by Style",
			styleOptions,
			onlyOnView,
		});
	}

	try {
		const queryObj = {
			q: selectedStyle,
			"query[bool][must][0][match_phrase][style_title]": selectedStyle,
			limit: RESULTS_PER_PAGE,
			fields: `${SEARCH_FIELDS},is_on_view,gallery_title`,
		};

		if (onlyOnView) {
			queryObj["query[bool][must][1][term][is_on_view]"] = "true";
		}

		const params = new URLSearchParams(queryObj);

		const response = await fetch(`${API_BASE}/artworks/search?${params}`, {
			headers: API_HEADERS,
			signal: AbortSignal.timeout(10000),
		});

		if (!response.ok) {
			throw new Error(
				`Art Institute API answered with status ${response.status}`,
			);
		}

		const result = await response.json();
		rememberImageBase(result);

		const artworks = result.data.map((artwork) => ({
			id: artwork.id,
			title: artwork.title,
			artist: artwork.artist_title || "Artist unknown",
			date: artwork.date_display,
			imageUrl: buildImageUrl(artwork.image_id, 400),
			galleryText: artwork.is_on_view
				? artwork.gallery_title
					? `On view in ${artwork.gallery_title}`
					: "On view at the museum"
				: "",
		}));

		const total = result.pagination ? result.pagination.total : null;
		let countText = "";
		if (Number.isInteger(total) && total > artworks.length) {
			countText = `Showing ${artworks.length} of ${total.toLocaleString("en-US")} works`;
		} else if (artworks.length === 1) {
			countText = "1 work found";
		} else if (artworks.length > 1) {
			countText = `${artworks.length} works found`;
		}

		res.render("styles", {
			// "On view" narrows the list, so that view gets a title of its own.
			title: onlyOnView
				? `Style: ${selectedStyle}, on view`
				: `Style: ${selectedStyle}`,
			selectedStyle,
			onlyOnView,
			styleOptions,
			artworks,
			countText,
			noResults: artworks.length === 0,
		});
	} catch (error) {
		console.error("Style search failed:", error.message);
		res.status(502).render("styles", {
			title: "Error: Explore by Style",
			selectedStyle,
			onlyOnView,
			styleOptions,
			apiError: true,
		});
	}
});

/* ---------- Route map ----------
   Every route listed here is built.
     GET  /                       Home page, with a featured artwork
     GET  /search                 search the Art Institute API, show results
     GET  /artwork/:id            one artwork from the API, with the Save form
     GET  /api/artworks/:id       return one artwork's API data as JSON
     GET  /register               the form for making an account
     POST /register               make the account (uses db.createUser), log in, go to /welcome
     GET  /welcome                shown to a new user; leads to My Notebook
     GET  /login                  the Log in form
     POST /login                  check the username and password (uses db.getUserByUsername)
     POST /logout                 log out, then go to /logged-out
     GET  /logged-out             says "You are logged out"
   The six notebook routes below need a login and act only on the user's own notes.
     GET  /collection             My Notebook: list saved notes (uses db.getNotesByUser)
     POST /collection             save a note (uses db.createNote)
     GET  /collection/:id/edit    edit form for one note (uses db.getNoteById)
     POST /collection/:id/edit    update the note (uses db.updateNote)
     GET  /collection/:id/delete  ask before deleting a note (uses db.getNoteById)
     POST /collection/:id/delete  delete the note (uses db.deleteNote)
     GET  /styles                 Explore by Style: browse works in one movement
     GET  /help                   Help: how to use the site
   Add any new route above the "Page not found" section. */

/* ---------- Page not found ---------- */

// Runs only when no route above matched. Keep this below every route.
app.use((req, res) => {
	renderNotFound(res);
});

/* ---------- Errors ---------- */

// Runs when a route fails, for example when the database cannot be read.
// The four parameters tell Express this is an error handler. Keep it last.
app.use((err, req, res, next) => {
	console.error("Request failed:", err.message);

	// If part of a page has already been sent, we cannot start a new one.
	// Hand the problem to Express, which closes the connection.
	if (res.headersSent) {
		return next(err);
	}

	res
		.status(err.status || 500)
		.render("error", { title: "Error: Something went wrong" });
});

/* ---------- Start the server ---------- */

app.listen(port, () => {
	console.log(`Gallery Notebook running at http://localhost:${port}`);
});

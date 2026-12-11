# Leon Vikanes | Personal portfolio

Open `index.html` in a browser. To test saved themes across pages and after a reload, serve this folder over HTTP. From the project directory, run `python -m http.server 8000` and open `http://localhost:8000`. Stop the server with Ctrl+C.

## Checkoff walkthrough

1. Open [index.html](index.html). Show the introduction, Hobbies section, and the unordered list (`ul` with three `li` elements). Use the header to visit Projects, Hobbies, and Contact, then use Home to return. The **Get in touch** footer buttons also open [contact.html](contact.html).
2. Point out the two project articles on [projects.html](projects.html) and the form on the Contact page. All four documents use `header`, `nav`, `main`, `section`, headings, paragraphs, and `footer`. Their `head` includes character encoding, viewport, description, and a page title.
3. Show the five local images on Home and Projects, plus the eight slideshow placeholders on [hobbies.html](hobbies.html). Resize the browser to see the layouts adapt. All pages share [styles.css](styles.css), which uses Grid for the columns, media queries for narrow screens, and custom properties for the colors.
4. Click **Light mode**, navigate to another page, and reload. Click **Dark mode** to switch back. In [script.js](script.js), a click listener updates the root element’s `data-theme` attribute, CSS uses that attribute to select a palette, and `localStorage` saves the preference. Use HTTP for this demo because storage behavior on local file URLs varies by browser.
5. Try submitting the form with empty fields or an invalid email. The browser blocks submission using `required` and `type="email"`. With valid values, the `submit` listener calls `preventDefault()` and updates the status message. The form is a local demo and needs a service or server if you want to receive messages.
6. On Hobbies, use the arrows and dots in one slideshow and check that the other three stay on their current photos. The shared script gives each `data-slideshow` its own current index and shows the selected image inside a fixed 16:9 frame.

## Personalize and submit

- Review the sample hobby list and replace the AI study notes idea with a project of your choice. The first project card describes this portfolio.
- Replace the generated sample images with your own JPEGs at these paths. Update the corresponding `alt` text and captions if the subjects change. If the size changes, update the HTML width and height to the new values.

| Local file | Suggested replacement |
| --- | --- |
| `images/norway-fjord.jpg` | A landscape from home |
| `images/berkeley-campus.jpg` | A photo from your exchange |
| `images/east-bay-trail.jpg` | A hobby photo |
| `images/portfolio-project.jpg` | A screenshot of this site |
| `images/ai-notes.jpg` | An image of your second project |

### Hobbies photos

Edit the four paragraphs in [hobbies.html](hobbies.html). Replace these placeholders in `images/hobbies/` with your JPEGs and update each image’s `alt` text to describe the new photo. The placeholders are 960 × 540 pixels. For the same framing, use 16:9 photos.

| Section | Filenames in `images/hobbies/` |
| --- | --- |
| Food & Cooking | `food-cooking-1.jpg`, `food-cooking-2.jpg` |
| Vintage Road Bikes | `vintage-road-bikes-1.jpg`, `vintage-road-bikes-2.jpg` |
| Cinema & Photography | `cinema-photography-1.jpg`, `cinema-photography-2.jpg` |
| Music & DJing | `music-djing-1.jpg`, `music-djing-2.jpg` |

Compare the layout with your Figma mockup if you made one. Upload the code and images to GitHub, submit the repository through the Project 1 Gradescope assignment, and present the site and code at a Full Stack office-hours checkoff. [Assignment brief](https://fullstackdecal.com/docs/Assignments/Projects/PersonalWebsite)

## Sample image prompts

The five sample JPEGs were created with the built-in imagegen tool.

- **norway-fjord.jpg**. Wide cinematic editorial photograph of a Norwegian fjord at blue hour, pale blue twilight and low clouds over dark rugged mountains, ink-blue still water occupying the lower third, small warm shore lights on the far left, quiet and photographic. Landscape 3:2 for a minimalist dark student portfolio. No people, lettering, graphics, border or watermark.
- **berkeley-campus.jpg**. Photorealistic wide editorial photograph inspired by the UC Berkeley campus, Sather Tower among dark green trees viewed from across campus with soft early evening light and fine film grain. Muted blue and olive palette. Landscape 3:2. No people close to camera, lettering, border or watermark.
- **east-bay-trail.jpg**. Photorealistic wide editorial photograph of a winding East Bay ridgeline trail beneath soft mist and overcast blue dusk, grassy hills with a few dark trees, muted blue and sage tones, subtle film grain. Landscape 3:2. No people, lettering, border or watermark.
- **portfolio-project.jpg**. Landscape 3:2. Photorealistic editorial desk photograph, an open laptop viewed at a slight angle on a charcoal desk in a quiet dark room, screen shows a minimal dark portfolio design made of typography-like marks and small blue image blocks with no legible lettering, soft cool light, subtle film grain. No logos or watermark.
- **ai-notes.jpg**. Landscape 3:2. Photorealistic editorial close-up of an open squared-paper notebook with an abstract hand-drawn network of connected dots and arrows, dark pencil beside it on a charcoal desk, warm gray paper, moody directional blue evening light and subtle film grain. No readable text, hands, or watermark.

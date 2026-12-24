# Tziaphas — MCU Archive

This is the website project folder, named after the student's surname.

- `index.html` — Home page
- `reviews.html` — searchable gallery; select a poster or title to open a movie's detail page
- `movie.html` — shared movie-detail template, selected using the movie link
- `media.html` — embedded trailers, MCU timeline, facts table, lists and expandable information
- `css/style.css` — external CSS
- `js/movies.js` — movie list, local poster matching and search
- `js/movie-page.js` — synopsis, release-date and principal-cast display

## Assignment checklist

| Requirement | Status | Where |
|---|---|---|
| At least 3 pages | Met | Home, Movies, Media & Timeline, plus movie detail template |
| External, internal and inline CSS | Met | `css/style.css`, page `<style>` blocks, inline style on Home |
| Numbered and unnumbered lists | Met | Timeline ordered list and information bullet lists |
| Table | Met | Media & Timeline facts table |
| Top navigation and external links | Met | Header on all pages; Marvel link |
| Show/hide text | Met | Expandable `details/summary` sections |
| Images | Met | Artwork and poster gallery |
| Embedded videos | Partly met | YouTube trailers embedded on Media page and on movie pages when a verified video ID is available |
| Local video file in `video/` | Not yet met | Folder provided; no local video file has been supplied |
| Overall design/functionality | Implemented | Responsive MCU theme, search, clickable movie cards and detail pages |
| Oral presentation | Draft included below | Read and adapt in your own words |

## Movie detail information

Movie pages retrieve the synopsis and film infobox from Wikipedia at runtime. The cast section displays the principal cast listed by the source; it cannot honestly guarantee every extra or uncredited performer. Six films have verified embedded trailer IDs. Other film pages provide a YouTube trailer-search link rather than embedding an unverified video. Exact release dates and cast availability depend on the source page and internet connection.

## Multimedia folders

- `img/` stores website artwork and posters.
- `sounds/` is reserved for audio assets.
- `video/` is reserved for a locally stored video. The current trailer players stream from YouTube; they are not saved as local files. Do not download and re-upload copyrighted movie trailers.

## Oral presentation draft

“My website is called MCU Archive. It introduces the Marvel Cinematic Universe and contains a Home page, a Movies gallery, and a Media and Timeline page. I used external CSS in the stylesheet, internal CSS in page style blocks, and inline CSS on the Home page. The site includes ordered and unordered lists, a table, top navigation, external links, expandable text, images and embedded YouTube trailers. Each movie card is clickable and opens a detail page with a synopsis, release information, cast information and a trailer or trailer link. I also used JavaScript for the movie search and for loading movie information. The website is responsive and uses a consistent dark red and black design.”

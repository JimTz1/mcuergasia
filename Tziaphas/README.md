# Tziaphas — MCU Archive

This is the website project folder, named after the student's surname.

- `index.html` — Home page
- `reviews.html` — searchable poster gallery; each movie opens its detail page
- `movie.html` — shared movie-detail template, selected using the movie link
- `media.html` — embedded trailers, MCU timeline, facts table, lists and expandable information
- `css/style.css` — external CSS
- `js/movies.js` — movie list, poster matching and search
- `js/movie-page.js` — synopsis, release-date and principal-cast display
- `img/` — poster and other image assets
- `sounds/` — folder reserved for sound assets
- `video/` — folder reserved for a locally stored video

## Assignment checklist

| Requirement | Where it is used |
|---|---|
| At least three web pages | Home (`index.html`), Movies (`reviews.html`), Media & Timeline (`media.html`), plus the shared movie detail page (`movie.html`). |
| All three CSS methods | External: all pages link to `css/style.css`. Internal: page-specific `<style>` blocks in Home, Movies and Media. Inline: the Home page heading has a `style` attribute for its text shadow. |
| Numbered and unnumbered lists | Numbered: MCU phase timeline (`<ol>`) on Media & Timeline. Unnumbered: the phase information and quick-facts lists (`<ul>`) on Media & Timeline and Home. |
| Table | The MCU facts table on Media & Timeline. |
| Top navigation and external hyperlinks | The header navigation appears at the top of Home, Movies, Media & Timeline and the movie detail page. The Marvel link and film-article links lead to external websites. |
| Show and hide text | Expandable `<details>` sections on Media & Timeline and the movie detail page. Click each summary to reveal or hide its explanation. |
| Images | Movie posters in the Movies gallery and detail pages; the multiverse artwork on Media & Timeline. The Home page no longer uses the Infinity Saga background picture. |
| Videos: local and embedded | Embedded: six YouTube trailers on Media & Timeline, plus trailers on the individual movie pages (except Avengers: Doomsday). **Local video: not yet completed** — the `video/` folder exists, but it does not currently contain a locally saved video file. Add an original video you made or a video you have permission to use to complete this part. |
| Overall design and functionality | Responsive MCU theme, consistent red/dark palette, top navigation, searchable movie gallery, clickable posters, movie detail pages and embedded trailers. |
| Oral presentation | Explain the four pages, the three CSS methods, lists, table, navigation, expandable sections, images, embedded trailers and the missing local-video item honestly. |

## Movie detail information

Movie pages retrieve the synopsis and film infobox from Wikipedia at runtime. The cast section displays principal cast listed by the source; it cannot guarantee every extra or uncredited performer. Trailer videos are embedded from YouTube and remain hosted there; they are not downloaded into this project.

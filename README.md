# mamsie-65--rome-trip

Birthday site for a 65th birthday trip to Rome: the greeting, the packing list, the day-by-day program and a photo album.

Live: https://larsboesenach.github.io/mamsie-65--rome-trip/

## Structure

```
index.html      all content, top to bottom in the order it appears on the page
css/style.css   all styling, grouped per section (hero, koffer, reisprogramma, ...)
js/main.js      only the interactions: parallax, fade-ins, pop-ups, zooming photos
img/            illustrations, icons and photos
```

## Editing content

Text lives in `index.html`. Each section and each day starts with a comment, for example `<!-- DAG 2: vrijdag 27 november -->`.

- **Add a photo to a day:** replace an empty polaroid
  `<button class="polaroid" ...><span class="polaroid-img"></span></button>`
  with one like the existing photos: add the `photo` class and a `style="background-image:url('img/ui/...')"`, plus a `polaroid-cap` caption.
- **Packing list cards:** the title and text of each icon are in the `data-title` and `data-text` attributes of the `<li>`.

No build step: open `index.html` in a browser, or serve the folder with any static web server. Every push to `main` updates the live site.

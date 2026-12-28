# Anessa Petteruti

Edit the shared page structure, piano navigation, and footer in `src/layout.html`.
Each file under `src/pages/` contains the page title, metadata, and one main
element. The filename determines the URL, with `home.html` serving as the root.

Run `python3 build.py` to generate the five static pages. The output files named
`index.html` are generated, so make changes in `src/` instead.

For local editing, run `python3 build.py --watch` in one terminal and
`python3 -m http.server 8000 --bind 127.0.0.1` in another. Refresh
http://127.0.0.1:8000/ after saving. CSS and JavaScript are served directly
from `css/site.css` and `js/navigation.js`. No packages are required.

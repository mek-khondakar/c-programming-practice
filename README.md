# C Workshop — C Programming Practice

A structured collection of 12 original C17 practice examples, tested with GCC, plus a responsive web study guide.

**[Open live demo](https://mek-khondakar.github.io/c-programming-practice/)** · [GitHub profile](https://github.com/mek-khondakar)

## Desktop preview

![Desktop preview of C Workshop — C Programming Practice](docs/desktop-preview.jpg)

Captured from the live GitHub Pages deployment in a 1348 × 926 desktop browser.

## Features

- Basics, arithmetic and conditionals
- Loops, factorial and prime testing
- Arrays, searching, strings and functions
- Pointers and structures
- Searchable study guide with sample stdin/stdout, downloadable C source and local completion tracking

## Technology

C17, GCC, Python 3 tests, HTML5, CSS3, JavaScript. No external UI frameworks or services are needed.

## Run locally

1. Clone this repository or download the source.
2. From the repository folder, run a static server:

   ```sh
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000` in a browser.

## Testing

Run:

```sh
python3 tests/test_examples.py
```

Every example is compiled using GCC with -std=c17 -Wall -Wextra -Werror -pedantic, then exercised with a documented input and expected output.

## Structure

- `index.html` — responsive application layout.
- `style.css` — styling, responsive breakpoints and states.
- `app.js` — interaction and rendering.
- `utils.js` — shared helpers.
- `exercises/` — 12 individually compilable C17 exercises.
- `catalog.js` — exercise guide content generated from make_catalog.py.
- `make_catalog.py` — source catalog generator.
- `tests/` — GCC runner and sample test cases.

## Notes and limitations

The web guide shows C source and sample results. It does not compile or execute arbitrary C programs in the browser. To edit example source and regenerate the website catalog and test cases, edit make_catalog.py and run it.

## Project context

A learning-oriented portfolio project created with AI-assisted development for the repository owner's study and practice. The source is available for review, learning and further improvement.

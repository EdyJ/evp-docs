# evp-docs

Sources for the [documentation of Edy's Vehicle Physics](https://evp.vehiclephysics.com). This
repository contains the sources for the documentation site only.

Follow [@VehiclePhysics](https://twitter.com/VehiclePhysics) for latest news and updates on the
project.

## Contributing

Feedback, improvements and corrections to the docs are welcome, specially typo and grammar fixes.
Feel free to submit your contributions via comments and/or pull requests.

Documents are plain markdown files under `docs/`. You don't need any special procedure for editing,
just a text editor. Previewing the HTML result requires building the docs.

## Building & previewing the docs

The HTML documentation is built out of the md files using [Zensical](https://zensical.org), which
requires Python 3.11 or later.

1. Clone the repository and open a console at its folder.
2. Create a virtual environment: `python -m venv .venv`
3. Activate it: `.venv\Scripts\activate` on Windows, `source .venv/bin/activate` elsewhere.
4. Install the requirements: `pip install -r requirements.txt`
5. Type `zensical serve` and navigate to `http://localhost:8000` in your browser.

The preview reloads whenever you modify the source files. `zensical build` writes the static site to
`site/`.

## Deployment

The `Dockerfile` builds the site and packages it in a static web server image listening on port
3001. The `Docker image` GitHub workflow publishes it to `ghcr.io` on pushes to `master` and `v*`
tags.

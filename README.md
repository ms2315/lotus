# Lotus

A 3D lotus on moonlit water whose petals are written in many languages.
Built with React, three.js and Vite. Live at https://ms2315.github.io/lotus/

## Work on it

```sh
cd app
npm install
npm run dev      # local server with live reload
npm run build    # writes ../index.html and ../assets
```

## Deploy

GitHub Pages serves the root of `main`. Run `npm run build`, then commit and push
the result together with the source. Do not edit `index.html` or `assets/` in the
root by hand: they are build output, and the next build overwrites them.

## Pictures

This repository and the site are public, so the real pictures are published encrypted.
`app/gallery/` holds:

- `demo/`: faceless drawings, shown to everyone
- `locked/`: the real artworks, encrypted with AES-GCM
- `private/` and `private.key`: the originals of `locked/` and their key, both ignored by git

The site shows the real artworks when it is opened with the private link,
`https://ms2315.github.io/lotus/#key=` followed by the contents of `private.key`. The browser
remembers the key. Keep a copy of `private.key`: without it the link cannot be made again.

To change pictures, run `app/scripts/prepare_photos.py` (it works on this computer only; see
the notes at its top), then `npm run lock-gallery` and `npm run build`. The portrait designs
are in `app/scripts/design_portraits.py`, the demo drawings in `make_demo_gallery.py`.

## Structure

```
index.html, assets/     build output that GitHub Pages serves
app/
  index.html            page shell, fonts, metadata
  src/
    App.jsx             chooses the place: paths, pond, museum or diary
    content/            all wording: messages, petal phrases, landing, museum, diary
    hooks/              useExperience (the pond's phases), usePlace, useFadeSwap
    components/
      Landing/          first page: the guide's welcome and the three paths
      Pond/             puts the lotus, its gate and its welcome together
      Gate/             opening messages and password
      LotusStage/       canvas, view buttons, bridge to the 3D scene
      WelcomeDialog/    greeting and introduction
      Museum/           captions, room buttons, bridge to the 3D museum
      Diary/            the 3D book, made with CSS
      Button/, FontPreloader/
    lib/                math, reduced motion, password check
    styles/             global styles; the rest are CSS modules
    scene/              the 3D pond, independent of React
      LotusScene.js     renderer, frame loop, public methods
      objects/          lotus, water, lily pads, droplets, fireflies, sky
      controls/         camera rig, picking, pointer and keyboard input
      effects/          glow
      textures/         petal writing, leaf veins
      shaders/          GLSL
    landing/            the 3D paths, independent of React
    museum/             the 3D museum, independent of React
      MuseumScene.js    renderer, frame loop, public methods
      plan.js           walls, doors and places for pieces
      building/, exhibits/, people/, controls/
```

three.js is pinned to 0.128: later versions changed colour handling, which would
alter the look of the scene.

# Lotus

A 3D lotus on moonlit water whose petals are written in many languages.
Built with React, three.js and Vite. Live at https://ms2315.github.io/lotus/

## Work on it

```sh
cd app
npm install
npm run dev      # local server with live reload
npm run build    # writes ../index.html and ../assets, with the demo pictures

npm run dev:private    # the same with the real photos, on this computer only
npm run build:private  # a build that contains the real photos
```

## Deploy

GitHub Pages serves the root of `main`. Run `npm run build`, then commit and push
the result together with the source. Do not edit `index.html` or `assets/` in the
root by hand: they are build output, and the next build overwrites them.

## Pictures

The museum uses one of two sets in `app/gallery/`:

- `demo/`: drawings, used by default
- `private/`: the real photos, ignored by git

This repository and the site are public. The password only hides the page: every file in a
build can be downloaded without it. Pushing a `build:private` build publishes the photos.

`app/scripts/prepare_photos.py` makes the photo, pencil and depth versions on your own
computer. `app/scripts/make_demo_gallery.py` draws the demo set.

## Structure

```
index.html, assets/     build output that GitHub Pages serves
app/
  index.html            page shell, fonts, metadata
  src/
    App.jsx             puts the three layers together
    content/            all wording: messages, petal phrases, museum, diary
    hooks/              useExperience (gate > blooming > welcome > playing), useFadeSwap
    components/
      Gate/             opening messages and password
      LotusStage/       canvas, view buttons, bridge to the 3D scene
      WelcomeDialog/    greeting and introduction
      PlaceMenu/        the way to the museum and the diary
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
    museum/             the 3D museum, independent of React
      MuseumScene.js    renderer, frame loop, public methods
      plan.js           walls, doors and places for pieces
      building/, exhibits/, people/, controls/
```

three.js is pinned to 0.128: later versions changed colour handling, which would
alter the look of the scene.

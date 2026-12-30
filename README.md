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

The pictures in `app/gallery/pictures/` are public, like the rest of this repository.
Each is `NN-figure` (cut out of a portrait), `NN-line` (cut out of a pencil sketch),
`NN-photo` or `NN-relief`; the last two make a statue or hologram. To add one, make it with
`app/scripts/prepare_photos.py` and `living_layers.py` (see the notes at their tops), copy the
files the site needs into that folder, and run `npm run build`.

Pictures move like the ones in the stories: `app/src/living/` draws the scenery behind and
around the figure, live, in the museum and in the diary. The figure itself is never animated.
The designs follow `app/scripts/design_portraits.py`. The wizard robes
of the statues and holograms are drawn by `app/scripts/robe_figures.py`; faces and hair stay
as they are in the photo. `app/gallery/private/` holds the working
copies and is ignored by git.

## Structure

```
index.html, assets/     build output that GitHub Pages serves
app/
  index.html            page shell, fonts, metadata
  src/
    App.jsx             chooses the place: paths, pond, museum or diary
    content/            all wording: messages, petal phrases, landing, museum, diary, riddles
    hooks/              useExperience (the pond's phases), usePlace, useFadeSwap
    components/
      Landing/          first page: the guide's welcome and the three paths
      Riddle/           the question before the museum and the diary
      Pond/             puts the lotus, its gate and its welcome together
      Gate/             opening messages and password
      LotusStage/       canvas, view buttons, bridge to the 3D scene
      WelcomeDialog/    greeting and introduction
      Museum/           captions, room buttons, bridge to the 3D museum
      Diary/            the folded map that turns like a book, made with CSS
      MapDrawing/       corridors and walking footprints on the parchment
      MagicTrail/       sparks that fall from the wand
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
    living/             the moving scenery of portraits and sketches
    magic/              owls, brooms, candles, armour, staircases, flying books
    landing/            the 3D paths, independent of React
    museum/             the 3D museum, independent of React
      MuseumScene.js    renderer, frame loop, public methods
      plan.js           walls, doors and places for pieces
      building/, exhibits/, people/, controls/
```

three.js is pinned to 0.128: later versions changed colour handling, which would
alter the look of the scene.

import { BoxGeometry, CanvasTexture, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, sRGBEncoding, Vector3 } from 'three';
import { clamp } from '../../lib/math.js';
import { createLivingPicture } from '../../living/createLivingPicture.js';
import { createSpotTexture } from '../textures.js';

const MAX_WIDTH = 1.75;
const MAX_HEIGHT = 2.1;
const CENTRE_Y = 1.75;

const STYLES = {
  art: { frame: 0xc89a3e, rail: 0.07, mount: 0.16 },
  sketch: { frame: 0x6a4529, rail: 0.045, mount: 0.1 },
};

const NEAR = 11; // metres from which a picture is seen moving

/** A designed portrait or a pencil sketch, framed and lit from above. The scenery in it moves. */
export async function createFramedPicture({ picture }, kind) {
  const living = await createLivingPicture(picture, kind, matchMedia('(pointer:coarse)').matches ? 800 : 1000);
  living.draw(0);
  const texture = new CanvasTexture(living.canvas);
  texture.encoding = sRGBEncoding;
  texture.anisotropy = 8;
  const { frame, rail, mount } = STYLES[kind];
  const aspect = texture.image.width / texture.image.height;
  const height = Math.min(MAX_HEIGHT, MAX_WIDTH / aspect);
  const width = height * aspect;

  const group = new Group();
  const hang = new Group();
  hang.position.y = CENTRE_Y;
  group.add(hang);

  const glow = new Mesh(
    new PlaneGeometry(width + 2, height + 2),
    new MeshBasicMaterial({ map: createSpotTexture('255,206,130'), transparent: true, opacity: 0.55, depthWrite: false }),
  );
  glow.position.set(0, 0.25, 0.006);
  hang.add(glow);

  const outerWidth = width + 2 * (mount + rail);
  const outerHeight = height + 2 * (mount + rail);
  const board = new Mesh(new BoxGeometry(outerWidth, outerHeight, 0.04), new MeshStandardMaterial({ color: 0xf6e9cb, roughness: 1 }));
  board.position.z = 0.03;
  hang.add(board);

  const railMaterial = new MeshStandardMaterial({ color: frame, roughness: 0.45, metalness: 0.15 });
  for (const side of [-1, 1]) {
    const across = new Mesh(new BoxGeometry(outerWidth, rail, 0.09), railMaterial);
    across.position.set(0, side * (outerHeight - rail) * 0.5, 0.05);
    const upright = new Mesh(new BoxGeometry(rail, outerHeight, 0.09), railMaterial);
    upright.position.set(side * (outerWidth - rail) * 0.5, 0, 0.05);
    hang.add(across, upright);
  }
  hang.traverse((node) => (node.castShadow = node !== glow));

  const image = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ map: texture }));
  image.position.z = 0.056;
  hang.add(image);

  const visitor = new Vector3();
  return {
    group,
    update(now) {
      // Never hangs quite still
      hang.rotation.z = 0.007 * Math.sin(now * 0.7 + picture * 1.9);
    },
    /** How much a new frame would be noticed from the camera: 0 for not at all. */
    interest(camera) {
      group.worldToLocal(visitor.copy(camera.position));
      const distance = visitor.length();
      return visitor.z > 0.3 && distance < NEAR ? 1 / distance : 0;
    },
    /** Paints the next frame, as seen by the visitor last measured. */
    repaint(now) {
      living.draw(now, clamp(visitor.x / Math.max(1, visitor.z), -1, 1));
      texture.needsUpdate = true;
    },
  };
}

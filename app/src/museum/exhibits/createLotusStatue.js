import {
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  MeshStandardMaterial,
  sRGBEncoding,
  SphereGeometry,
} from 'three';
import { LETTERING } from '../../lib/fonts.js';
import { EXHIBITS } from '../../content/museum.js';
import { createFlowerHeart } from '../../scene/objects/createFlowerHeart.js';
import { createLeafGeometry } from '../../scene/objects/createLeafGeometry.js';
import { createLotusFlowers, createPetalMaterial } from './createLotusFlower.js';

function toTexture(canvas) {
  const texture = new CanvasTexture(canvas);
  texture.encoding = sRGBEncoding;
  texture.anisotropy = 8;
  return texture;
}

/** Polished dark granite with pale and golden flecks. */
export function createGraniteMaterial() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#26272b';
  ctx.fillRect(0, 0, 512, 512);
  let state = 5;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const colors = ['#1a1b1e', '#34363b', '#43464c', '#5c5f66', '#8d8a84', '#9c8250'];
  for (let i = 0; i < 9000; i++) {
    ctx.fillStyle = colors[Math.floor(random() ** 1.8 * colors.length)];
    ctx.globalAlpha = 0.25 + random() * 0.5;
    ctx.beginPath();
    ctx.ellipse(random() * 512, random() * 512, 0.6 + random() * 2.6, 0.6 + random() * 1.8, random() * 3, 0, 7);
    ctx.fill();
  }
  return new MeshStandardMaterial({ map: toTexture(canvas), roughness: 0.28 });
}

function createPlateTexture(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 288;
  const ctx = canvas.getContext('2d');
  // Brushed gold: a sweep of light with fine horizontal scratches
  const sheen = ctx.createLinearGradient(0, 0, 1024, 288);
  for (const [at, color] of [
    [0, '#a8782a'],
    [0.22, '#f0cf7c'],
    [0.42, '#c8973e'],
    [0.6, '#fbe6a6'],
    [0.8, '#c08d36'],
    [1, '#e6c06a'],
  ]) {
    sheen.addColorStop(at, color);
  }
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 1024, 288);
  for (let y = 0; y < 288; y += 2) {
    ctx.fillStyle = `rgba(90,55,10,${0.03 + 0.05 * Math.abs(Math.sin(y * 12.9))})`;
    ctx.fillRect(0, y, 1024, 1);
  }
  ctx.strokeStyle = 'rgba(92,58,14,.8)';
  ctx.lineWidth = 4;
  ctx.strokeRect(26, 26, 972, 236);

  // Engraved: a light lower edge under dark letters
  ctx.font = `700 88px ${LETTERING}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(255,244,205,.9)';
  ctx.fillText(text, 512, 149, 900);
  ctx.fillStyle = '#4d2f08';
  ctx.fillText(text, 512, 145, 900);
  return toTexture(canvas);
}

function createNameplate(text) {
  const group = new Group();
  const map = createPlateTexture(text);
  const gold = new MeshStandardMaterial({ map, roughness: 0.3, emissive: 0x3a2705 });
  const plate = new Mesh(new BoxGeometry(1.28, 0.36, 0.03), gold);
  plate.castShadow = true;
  group.add(plate);
  const screw = new SphereGeometry(0.014, 12, 8);
  for (const x of [-0.585, 0.585]) {
    for (const y of [-0.13, 0.13]) {
      const head = new Mesh(screw, gold);
      head.position.set(x, y, 0.016);
      group.add(head);
    }
  }
  return group;
}

function createPedestal() {
  const granite = createGraniteMaterial();
  const group = new Group();
  // [width, height, bottom]
  for (const [width, height, y] of [
    [2.2, 0.14, 0],
    [2.02, 0.09, 0.14],
    [1.72, 0.76, 0.23],
    [1.9, 0.06, 0.99],
    [2.02, 0.1, 1.05],
  ]) {
    const block = new Mesh(new BoxGeometry(width, height, width), granite);
    block.position.y = y + height / 2;
    block.castShadow = block.receiveShadow = true;
    group.add(block);
  }
  return { group, granite };
}

/** The white lotus in carved marble, on dark stone with a golden nameplate. */
export function createLotusStatue() {
  const group = new Group();
  const { group: pedestal, granite } = createPedestal();
  group.add(pedestal);

  const { title } = EXHIBITS.find(({ room }) => room === 'hall');
  const nameplate = createNameplate(title);
  nameplate.position.set(0, 0.62, 0.875);
  group.add(nameplate);

  // A carved leaf in the same dark stone holds the flower
  const dish = new Mesh(new CylinderGeometry(0.3, 0.44, 0.12, 48), granite);
  dish.position.y = 1.2;
  const leafStone = granite.clone();
  leafStone.side = DoubleSide;
  const leaf = new Mesh(createLeafGeometry(0.92, 1), leafStone);
  leaf.position.y = 1.2;
  leaf.castShadow = leaf.receiveShadow = true;

  const flower = createLotusFlowers(createPetalMaterial());
  const heart = createFlowerHeart();
  heart.update(1);
  flower.add(heart.group);
  flower.scale.setScalar(0.94);
  flower.position.y = 1.34;

  group.add(dish, leaf, flower);
  return { group };
}

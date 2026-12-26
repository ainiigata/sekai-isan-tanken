// Run from Node without a browser, network or installed packages.
"use strict";
const assert = require("node:assert/strict");
global.window = global;
global.THREE = require("./scripts/vendor/three.min.js");
for (const script of ["places", "questions", "model-kit", "models-first", "models-world"]) {
  require("./scripts/" + script + ".js");
}
const labels = {...firstLabels, ...worldLabels};
const ids = PLACES.map(site => String(site.id));
assert.deepEqual(Object.keys(labels), ids);
assert.deepEqual(Object.keys(TankenQuestions), ids);
const looks = new Set();
const settings = [0, .25, .5, .75, 1];
for (const {id, name} of PLACES) {
  const prefix = id + " " + name;
  assert.equal(labels[id].length, 3, prefix);
  assert.equal(TankenQuestions[id].length, 2, prefix);
  for (const field of [...labels[id], ...TankenQuestions[id]]) {
    assert.ok(typeof field === "string" && field.trim(), prefix);
  }
  const steps = new Set();
  for (const t of settings) {
    const model = Diorama.build(id, t);
    const objects = [];
    model.updateMatrixWorld(true);
    model.traverse(o => {
      assert.ok(o.matrixWorld.elements.every(Number.isFinite), prefix);
      if (!o.isMesh) return;
      const {geometry, material} = o;
      assert.ok(geometry.attributes.position.array.every(Number.isFinite), prefix);
      assert.ok(material.color.toArray().every(Number.isFinite), prefix);
      objects.push([geometry.type, geometry.parameters, material.color.getHex(), material.opacity, o.matrixWorld.elements]);
    });
    assert.ok(objects.length > 1, prefix + " missing geometry");
    const signature = JSON.stringify(objects);
    steps.add(signature);
    if (t === .5) {
      assert.ok(!looks.has(signature), prefix + " repeats a previous model");
      looks.add(signature);
    }
    const parent = new THREE.Group();
    parent.add(model);
    Diorama.dispose(model);
    assert.equal(parent.children.length, 0, prefix + " was not detached");
  }
  // The tumulus and the pyramid change the camera instead of the object.
  if (![23, 28].includes(id)) assert.ok(steps.size > 1, prefix + " does not change");
}
console.log("OK: " + ids.length + " dioramas at " + ids.length * settings.length + " slider positions.");

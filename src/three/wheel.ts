import * as T from "three";

/** Cada roda pertence a uma cena. Os lotes repetidos compartilham geometria
 * e material, liberados uma única vez pela cena ao sair da página. */
export function buildWheel(root: T.Group, fixed: T.Group) {
  const paint = (color: number, specular: number, shininess: number) =>
    new T.MeshPhongMaterial({ color, specular, shininess });
  const rubber = paint(0x19191e, 0x17171a, 16);
  const alloy = paint(0x484b53, 0xdde8ff, 45);
  const silver = paint(0xb3b8c2, 0xffffff, 75);
  const graphite = paint(0x202128, 0x656572, 35);
  const red = paint(0xc3070b, 0xffac97, 48);
  const black = paint(0x08080a, 0x111111, 12);
  const tau = Math.PI * 2;

  function add(geometry: T.BufferGeometry, material: T.Material, z: number) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.z = z;
    root.add(mesh);
    return mesh;
  }

  // Um desenho de seção transversal mantém o ombro arredondado sem subdividir a banda inteira.
  function profile(points: number[][], material: T.Material) {
    const mesh = add(new T.LatheGeometry(points.map(([r, z]) => new T.Vector2(r, z)), 96), material, 0);
    mesh.rotation.x = Math.PI / 2;
  }
  profile([[1.49,-.54],[1.83,-.54],[1.94,-.49],[1.99,-.39],[1.99,.39],
    [1.94,.49],[1.85,.55],[1.68,.57],[1.51,.54],[1.47,.46]], rubber);
  profile([[1.48,.55],[1.43,.55],[1.39,.48],[1.39,-.5],[1.53,-.5],[1.53,.54],[1.48,.55]], graphite);

  function ring(radius: number, tube: number, z: number, material: T.Material) {
    add(new T.TorusGeometry(radius, tube, 6, 96), material, z);
  }
  ring(1.87,.009,.548,rubber);
  ring(1.62,.011,.563,rubber);
  ring(1.51,.025,.55,silver);
  ring(1.46,.017,.559,red);
  ring(1.39,.028,.49,alloy);

  // Cada repetição radial custa uma chamada de desenho por lote.
  function radial(geometry: T.BufferGeometry, material: T.Material, count: number, offset = 0) {
    const batch = new T.InstancedMesh(geometry, material, count);
    const matrix = new T.Matrix4();
    for (let i = 0; i < count; i++) {
      batch.setMatrixAt(i, matrix.makeRotationZ(offset + tau * i / count));
    }
    root.add(batch);
  }
  for (const side of [-1, 1]) {
    for (const row of [0, 1]) {
      radial(new T.BoxGeometry(.13,.045,.186).rotateY(side * .22)
        .translate(0,1.99,side * (.105 + row * .208)), rubber, 82, row * .023);
    }
  }

  function disc(radius: number, depth: number, z: number, material: T.Material) {
    add(new T.CylinderGeometry(radius, radius, depth, 64).rotateX(Math.PI / 2), material, z);
  }
  disc(1.23,.1,.01,alloy);
  ring(1.215,.012,.06,silver);
  disc(.62,.12,.09,graphite);
  for (let i = 0; i < 3; i++) {
    radial(new T.CircleGeometry(.031,8).translate(0,.87+i*.13,.063), black, 28, i*.06);
  }

  function bevel(points: number[][], depth: number, size: number) {
    const path = new T.Shape(points.map(([x,y]) => new T.Vector2(x,y)));
    return new T.ExtrudeGeometry(path, {
      depth, bevelSize: size, bevelThickness: size, bevelSegments: 2, steps: 1,
    });
  }
  const caliper = [[.87,-.34],[1.09,-.48],[1.2,-.39],[1.28,-.19],
    [1.28,.2],[1.19,.41],[1.07,.46],[.87,.29]];
  // A pinça fica presa à suspensão enquanto a roda e o disco giram.
  fixed.add(add(bevel(caliper,.18,.055),red,.095));
  for (const y of [-.21,0,.21]) {
    fixed.add(add(new T.BoxGeometry(.26,.03,.02).translate(1.08,y,0),red,.336));
  }

  // A inclinação dos raios mantém a pinça livre atrás da face da roda.
  for (const side of [-1,1]) {
    const spoke = [[.015,.3],[.14,.32],[.19,.72],[.44,1.33],[.29,1.38],[.04,.77]];
    const geometry = bevel(spoke.map(([x,y]) => [x*side,y]),.095,.025);
    radial(geometry.rotateX(.078).translate(0,0,.35),alloy,5,.32);
    const edge = [[.052,.41],[.103,.41],[.155,.73],[.395,1.34],[.323,1.36],[.082,.76]];
    radial(bevel(edge.map(([x,y]) => [x*side,y]),.006,.005)
      .rotateX(.078).translate(0,0,.474),silver,5,.32);
  }
  disc(.4,.18,.42,graphite);
  ring(.385,.018,.51,alloy);
  radial(new T.CylinderGeometry(.06,.06,.065,6).rotateX(Math.PI/2).translate(0,.288,.525),silver,5,.32);
  disc(.19,.055,.54,black);
  ring(.18,.012,.57,red);
  for (const x of [-.045,.045]) {
    add(new T.BoxGeometry(.046,.18,.014).rotateZ(-.36).translate(x,0,0),silver,.575);
  }
}

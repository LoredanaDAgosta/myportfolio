// Project circular cross sections of a trefoil, drawing the farthest first.
const ctx = document.querySelector<HTMLCanvasElement>('.art canvas')?.getContext('2d');
if (ctx) {
  const { sin, cos, PI, hypot, atan2 } = Math;
  const rings = Array.from({ length: 480 }, (_, i) => {
    const t = 2 * PI * i / 480;
    const dx = cos(t) + 4*cos(2*t);
    const dy = -sin(t) + 4*sin(2*t);
    const dz = 3*cos(3*t);
    return {
      x: sin(t) + 2*sin(2*t), y: cos(t) - 2*cos(2*t), z: sin(3*t),
      angle: atan2(dy, dx), tilt: Math.abs(dz)/hypot(dx, dy, dz)
    };
  });
  ctx.translate(560, 536);
  ctx.rotate(-0.19);
  ctx.scale(135, 135);
  for (const {x,y,z,angle,tilt} of rings.sort((a,b) => a.z-b.z)) {
    const light = (z+1)/2;
    const radius = .72 + .09*light;
    ctx.beginPath();
    ctx.ellipse(x,y,radius*tilt,radius,angle,0,2*PI);
    ctx.fillStyle = '#191414';
    ctx.fill();
    const sheen = ctx.createLinearGradient(x-.64,y-.54,x+.64,y+.54);
    sheen.addColorStop(0, '#ffb883');
    sheen.addColorStop(.28, '#ff642f');
    sheen.addColorStop(.62, '#a53619');
    sheen.addColorStop(1, '#ff905d');
    ctx.strokeStyle = sheen;
    ctx.lineWidth = .013 + .009*light;
    ctx.globalAlpha = .34 + .66*light;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

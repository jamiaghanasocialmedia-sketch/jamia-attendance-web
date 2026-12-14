import{Q as e,r as t,t as n}from"./index-B6PT8RPW.js";function r(r){let i=new e({name:`quality.loadFixture`,uniforms:{uIter:{value:Math.min(4096,Math.max(1,Math.round(r)))}},vertexShader:n,fragmentShader:`
      uniform float uIter;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 7.31 + gl_FragCoord.xy * 0.0013;
        float a = 0.0;
        for (int i = 0; i < 4096; i++) {
          if (float(i) >= uIter) break;
          p = fract(p * 1.6180339 + vec2(0.1234, 0.5678)) * 2.0 - 1.0;
          a += sin(p.x * 3.1 + a) * cos(p.y * 2.7 - a);
        }
        if (a < -1e30) gl_FragColor = vec4(a);
        else discard;
      }
    `,transparent:!1,blending:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),a=t(i);return a.name=`quality:loadFixture`,a.renderOrder=1e5,{mesh:a,dispose:()=>i.dispose()}}export{r as createLoadFixture};
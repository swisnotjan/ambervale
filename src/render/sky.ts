import type { Lens } from '../sim/contract'
import type { P3 } from './math'

type Light = { sun: P3; sky: P3; key: P3; fog: P3; rim: P3 }
export const skyLight: Record<Exclude<Lens, 'day'>, Light> = {
  blossom: {
    sun: [-0.865, 0.937, -0.721],
    sky: [0.679, 0.513, 0.679],
    key: [0.699, 0.501, 0.436],
    fog: [1, 0.644, 0.759],
    rim: [0.236, 0.09, 0.19],
  },
  sunset: {
    sun: [0.963, 0.67, -0.53],
    sky: [0.49, 0.329, 0.46],
    key: [1.01, 0.587, 0.226],
    fog: [1, 0.512, 0.253],
    rim: [0.235, 0.062, 0.09],
  },
  moon: {
    sun: [0.526, 0.825, -0.93],
    sky: [0.216, 0.263, 0.472],
    key: [0.293, 0.446, 0.801],
    fog: [0.407, 0.578, 0.9],
    rim: [0.023, 0.055, 0.211],
  },
  aurora: {
    sun: [-0.586, 0.88, -0.796],
    sky: [0.278, 0.204, 0.494],
    key: [0.194, 0.727, 0.738],
    fog: [0.07, 0.988, 0.706],
    rim: [0.117, 0.027, 0.227],
  },
  lanterns: {
    sun: [0.945, 0.802, -0.573],
    sky: [0.334, 0.176, 0.422],
    key: [0.672, 0.327, 0.517],
    fog: [0.983, 0.413, 0.34],
    rim: [0.183, 0.035, 0.183],
  },
}

export const radiance: Record<Lens, number> = {
  day: 0xffc246,
  blossom: 0xff89b6,
  sunset: 0xff922c,
  moon: 0x96edff,
  aurora: 0x59ffbc,
  lanterns: 0xff9f37,
}

// Only a natural daylight lens follows the full day cycle. The special
// lenses keep their color, with a much smaller amount of passing cloud.
export const timeShift = (lens: Lens, cycle: number) => (lens === 'day' ? cycle : cycle * 0.095)

/** Port, forest brook and river use the same sky. The reflection is broken
 * up by local ripple height, so the water keeps its own waves and scale. */
export const reflection = `
  uniform float glassIndex;
  vec3 reflectSky(vec3 c,vec2 p,float time,float wave,float crest){
    if(glassIndex<.5) return c;
    float n=wave-.5;
    float band=p.x*.46+p.y*.23+n*1.17+.12*sin(p.y+time*.359);
    float stripe=smoothstep(.15,.985,sin(band+.74));
    float light=dot(c,vec3(.22,.62,.16));
    float highlight=clamp(crest+smoothstep(.648,1.14,light),0.,1.);
    float streak=stripe*max(0.,wave-.18)*.643;
    if(glassIndex<1.5){
      return c*vec3(1.,.817,1.)+vec3(.497,.18,.192)*(light+streak)
             +vec3(1.,.837,.664)*highlight*.27;
    }
    if(glassIndex<2.5){
      return c*vec3(.896,.429,.594)+vec3(1.,.366,.05)*(light+streak*1.4)
             +vec3(1.,.679,.041)*highlight*.49;
    }
    if(glassIndex<3.5){
      return c*vec3(.315,.448,.771)+vec3(.273,.558,.944)*streak*.67
             +vec3(.493,.853,1.)*highlight*.735;
    }
    if(glassIndex<4.5){
      float a=sin(time*.133+band+.59*sin(p.y*.633-.144*time));
      vec3 ribbon=mix(vec3(.594,.032,.791),vec3(.028,.956,.596),a*.5+.5);
      float visible=.17+.83*smoothstep(.35,1.,abs(a));
      return c*vec3(.626,.362,.697)+ribbon*(visible*(.284+.39*wave)+highlight*.53);
    }
    float lantern=smoothstep(.75,.998,sin(band*1.79+.41*n));
    return c*vec3(1.,.273,.604)+vec3(.547,.071,.121)*(light+streak*.61)
           +vec3(1.,.573,.087)*(lantern*(.384+wave)*.58+highlight*.861);
  }
`

// A small colored fill at the face lit by the selected lens. Bright
// emissive voxels are exempt so windows and ores keep their own colors.
export const sideLight = `
  uniform float glassIndex;
  vec3 fromGlass(vec3 c,vec3 p,vec3 normal,float t){
    if(glassIndex<.5)return c;
    float openSide=max(0.,dot(normal,vec3(-.36,.71,-.54)));
    float band=.5+.5*sin(p.z*.64+p.x*.479+.33*sin(p.x*1.1+t*.62)+t*.205);
    if(glassIndex<1.5){
      return c+vec3(.096,.023,.042)*(.31+openSide*band);
    }
    if(glassIndex<2.5){
      return c+vec3(.159,.033,.019)*(.19+openSide*band);
    }
    if(glassIndex<3.5){
      return c*vec3(.883,.938,1.)+vec3(.045,.072,.16)*(.31+openSide*band);
    }
    if(glassIndex<4.5){
      vec3 ray=mix(vec3(.187,.018,.247),vec3(.016,.197,.173),smoothstep(.28,.692,band));
      return c+ray*(.286+.854*openSide);
    }
    return c+vec3(.162,.023,.046)*(.21+.841*openSide*band);
  }
`

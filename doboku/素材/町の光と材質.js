/* 自治体の土木実務ガイド | 俯瞰専用。原典の図版・写真、現場教材には適用しない。 */
;(() => {
  'use strict'

  // 1枚の循環画像に骨材の粒、土のむら、雨筋、微細な凹凸を格納する。
  // 縮小時はミップマップで高周波成分を落とし、カメラ移動中のちらつきを防ぐ。
  function makeGrains(n) {
    const bytes = new Uint8Array(n * n * 4)
    let seed = 71346
    const noise = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) >>> 24
    function tile(w,h) {
      const layer=new Uint8Array(n*n), grid=Uint8Array.from({length:w*h},noise)
      const sx=w/n, sy=h/n
      for(let y=0,k=0;y<n;y++) {
        const v=y*sy, j=v|0, b=v-j, row=j*w, next=((j+1)%h)*w
        for(let x=0;x<n;x++) {
          const u=x*sx,i=u|0,a=u-i,ii=(i+1)%w
          layer[k++]=(1-b)*((1-a)*grid[row+i]+a*grid[row+ii])
                       +b*((1-a)*grid[next+i]+a*grid[next+ii])
        }
      }
      return layer
    }
    const bed=tile(8,8), fine=tile(33,33), drip=tile(108,6), coarse=tile(84,84)
    for(let k=0,i=0;k<n*n;k++) {
      bytes[i++]=.62*noise()+.38*coarse[k]
      bytes[i++]=.57*bed[k]+.28*fine[k]+.15*noise()
      bytes[i++]=.71*drip[k]+.29*fine[k]
      bytes[i++]=.67*coarse[k]+.33*noise()
    }
    return bytes
  }

  // 町に入り直す際も再利用。GPU上のテクスチャは町ごとに破棄する。
  let bytes
  function grainTexture(T) {
    const n=256
    if(!bytes) bytes=makeGrains(n)
    const map = new T.DataTexture(bytes,n,n)
    map.wrapS = map.wrapT = T.RepeatWrapping
    map.magFilter = T.LinearFilter
    map.minFilter = T.LinearMipmapLinearFilter
    map.generateMipmaps = map.needsUpdate = true
    return map
  }

  // 樹冠の分布から地面に届く散乱光の減衰を近似。描画時に影を再計算しない。
  function forestShade(T, crowns) {
    const n=512, pixels=new Uint8Array(n*n), scale=n/64
    for (const mesh of crowns) {
      const m=mesh.instanceMatrix.array
      for(let i=0;i<mesh.count*16;i+=16) {
        const x=(m[i+12]+32)*scale, y=(m[i+14]+32)*scale
        const radius=Math.max(1.5,Math.min(16,.65*scale*Math.hypot(m[i],m[i+2])+1.4))
        for(let v=Math.max(0,Math.floor(y-radius));v<=Math.min(n-1,y+radius);v++)
          for(let u=Math.max(0,Math.floor(x-radius));u<=Math.min(n-1,x+radius);u++) {
            const f=1-((u+.5-x)**2+(v+.5-y)**2)/(radius*radius)
            if(f>0) pixels[v*n+u]=Math.min(255,pixels[v*n+u]+205*f*f)
          }
      }
    }
    const map = new T.DataTexture(pixels,n,n,T.RedFormat)
    map.magFilter = map.minFilter = T.LinearFilter
    map.needsUpdate=true
    return map
  }

  const grain = `
    vec4 kbtFine = texture2D(kbtGrains,bankUV*.167);
    vec4 kbtBroad = texture2D(kbtGrains,(sitePoint.xz-sitePoint.y*vec2(.88,.51))*.052);
    float grain=.57*kbtFine.a+.43*kbtBroad.r;
  `
  const canopy = `
    // 重なりの深い枝の下部を暗く、梢をやや黄緑に。
    float kbtTop=smoothstep(-.54,1.08,kbtLevel);
    diffuseColor.rgb*=mix(vec3(.63,.76,.78),vec3(1.18,1.09,.93),kbtTop)
                    * (.96+.51*(kbtFine.r-.5)+.48*(kbtBroad.g-.5));
  `
  const ground = `
    vec3 kbtWorldN = inverseTransformDirection(normal,viewMatrix);
    float kbtWall = 1.-smoothstep(.28,.89,abs(kbtWorldN.y));
    vec2 kbtWallUV = vec2(sitePoint.x+sitePoint.z,sitePoint.y);
    vec4 kbtStone = texture2D(kbtGrains,kbtWallUV*.19);
    bool kbtLake = distance(dye,waterTint)<.001;
    vec2 kbtWave = texture2D(kbtGrains,sitePoint.xz*vec2(.068,.23)+breeze*vec2(.002,-.018)).ag-.5;
    #ifdef KBT_TERRAIN
      float kbtShadow=texture2D(kbtShade,sitePoint.xz/64.+.5).r;
      diffuseColor.rgb*=1.-.39*kbtShadow;
    #endif
    if(kbtLake){
      roughnessFactor=.30+.16*kbtWave.y;
      normal=normalize(normal+mat3(viewMatrix)*vec3(.26*kbtWave.x,0.,.53*kbtWave.y));
      diffuseColor.rgb*=vec3(.95,.9,.95)*(.97+.35*(kbtBroad.g-.5));
    }else if(distance(dye,kbtRoad)<.001){
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15))),.54)
                     *(.91+.59*(kbtFine.r-.5)+.31*(kbtBroad.g-.5));
      roughnessFactor=.82+.19*(kbtFine.a-.5);
      normal=normalize(normal+mat3(viewMatrix)*vec3(kbtFine.r-.5,0.,kbtFine.a-.5)*.15);
    }else if(dye.g>dye.b*1.14&&dye.g>dye.r*1.03){
      float dry=smoothstep(.24,.81,.69*kbtBroad.g+.31*kbtFine.g);
      diffuseColor.rgb*=mix(vec3(.68,.83,.85),vec3(1.15,1.02,.84),dry);
      diffuseColor.rgb*=.96+.56*(kbtFine.r-.5);
      normal=normalize(normal+mat3(viewMatrix)*vec3(kbtFine.a-.5,0.,kbtFine.r-.5)*.36);
    }else{
      float hi=max(dye.r,max(dye.g,dye.b)),lo=min(dye.r,min(dye.g,dye.b));
      // 無彩色に近い外壁・躯体に限る。警告色、白線、作業者の服を保つ。
      float stoneMask=(1.-smoothstep(.22,.42,(hi-lo)/max(.01,hi)))
                     *smoothstep(.075,.22,hi)*(1.-smoothstep(.74,.95,hi));
      vec2 grit=mix(kbtFine.ra,kbtStone.ra,kbtWall)-.5;
      float streaks=kbtWall*(kbtStone.b-.5);
      diffuseColor.rgb*=1.+stoneMask*(.40*grit.x+.46*streaks+.33*(kbtBroad.g-.5)-.045);
      normal=normalize(normal+mat3(viewMatrix)*vec3(grit.x,grit.y,grit.y)*(.17*stoneMask));
      roughnessFactor=mix(roughnessFactor,.84+.16*grit.x,stoneMask);
    }
  `
  const sky = `
    if(kbtLake){
      float kbtF=1.-clamp(normal.z,0.,1.);
      outgoingLight=mix(outgoingLight,vec3(.48,.68,.83),.045+.31*kbtF*kbtF+.048*kbtWave.y);
    }
  `

  window.enhanceTownSurfaces = function ({T,scene,renderer}) {
    if(!renderer?.capabilities?.isWebGL2) return
    const targets=new Map(), crowns=[]
    scene.traverse(o=>{
      const mat=o.material
      if(!mat?.isMeshStandardMaterial) return
      const key=mat.customProgramCacheKey()
      if(key!=='basin' && key!=='foliage') return
      targets.set(mat,key)
      if(key==='foliage' && o.isInstancedMesh) crowns.push(o)
    })
    if(!targets.size) return
    const grains=grainTexture(T), shade=forestShade(T,crowns)
    function release(event) {
      const mat=event.target
      mat.removeEventListener('dispose',release)
      targets.delete(mat)
      if(!targets.size){grains.dispose();shade.dispose()}
    }
    for(const [mat,key] of targets) {
      const before=mat.onBeforeCompile, leaf=key==='foliage'
      mat.onBeforeCompile=function(shader,r) {
        before.call(this,shader,r)
        const fs=shader.fragmentShader
        if(!fs.includes('vec3 dye=') || !/float grain=[^;]+;/.test(fs)
           || !fs.includes('#include <normal_fragment_maps>')) return
        shader.uniforms.kbtGrains={value:grains}
        if(leaf){
          shader.vertexShader='varying float kbtLevel;\n'+shader.vertexShader.replace(
            '#include <begin_vertex>','#include <begin_vertex>\nkbtLevel = position.y;')
        }else{
          shader.uniforms.kbtShade={value:shade}
          shader.uniforms.kbtRoad={value:new T.Color(0x536971)}
        }
        const terrain=mat.vertexColors?'#define KBT_TERRAIN\n':''
        const params=leaf?'varying float kbtLevel;':'uniform sampler2D kbtShade; uniform vec3 kbtRoad;'
        shader.fragmentShader=terrain+'uniform sampler2D kbtGrains; '+params+'\n'+fs
          .replace(/float grain=[^;]+;/,grain)
          .replace('#include <normal_fragment_maps>','$&\n'+(leaf?canopy:ground))
          .replace('#include <opaque_fragment>',(leaf?'':sky)+'\n$&')
      }
      mat.customProgramCacheKey=()=>key+'-outdoor-1'
      mat.addEventListener('dispose',release)
      mat.needsUpdate=true
    }
  }
})()

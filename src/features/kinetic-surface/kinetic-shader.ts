/**
 * Custom GLSL vertex & fragment shaders for Mindlooms Kinetic Surface.
 * Single-draw-call InstancedMesh of softly beveled architectural micro-panels.
 * Driven by procedural collective waves + damped cursor/touch influence + copper specular reflection.
 */

export const kineticVertexShader = /* glsl */ `
  attribute vec3 aCenter;
  attribute float aPhase;
  attribute float aTone;

  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uPointerStrength;
  uniform vec2 uWaveOrigin;
  uniform float uWaveAge;
  uniform float uWaveActive;
  uniform float uEmerge;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vInfluence;
  varying float vTone;
  varying float vDepthShade;

  mat3 rotateAxisAngle(vec3 axis, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    float oc = 1.0 - c;
    return mat3(
      oc * axis.x * axis.x + c,           oc * axis.x * axis.y - axis.z * s,  oc * axis.z * axis.x + axis.y * s,
      oc * axis.x * axis.y + axis.z * s,  oc * axis.y * axis.y + c,           oc * axis.y * axis.z - axis.x * s,
      oc * axis.z * axis.x - axis.y * s,  oc * axis.y * axis.z + axis.x * s,  oc * axis.z * axis.z + c
    );
  }

  void main() {
    // 1. Slow collective architectural wave across neighbors
    float t = uTime * 0.55;
    float waveA = sin(aCenter.x * 0.52 + aCenter.y * 0.34 + t + aPhase * 0.4);
    float waveB = cos(aCenter.x * 0.28 - aCenter.y * 0.48 + t * 0.72);
    float idleAngle = (waveA * 0.11 + waveB * 0.08) * uEmerge;
    vec3 idleAxis = normalize(vec3(cos(aPhase + t * 0.25), sin(aPhase + t * 0.2), 0.12));

    // 2. Local cursor / touch influence field
    vec2 toPanel = aCenter.xy - uPointer;
    float dist = length(toPanel);
    float localRadius = 2.65;
    float falloff = exp(-(dist * dist) / (localRadius * 0.72));
    float pointerField = falloff * uPointerStrength;

    // 3. Propagating radial wave from tap / sweep origin
    float waveDist = length(aCenter.xy - uWaveOrigin);
    float waveFront = uWaveAge * 4.8;
    float ring = exp(-pow((waveDist - waveFront) * 1.15, 2.0)) * exp(-uWaveAge * 1.25) * uWaveActive;

    float totalInfluence = clamp(pointerField + ring * 0.9, 0.0, 1.35);

    // Tilt panel smoothly toward/around interaction vector (never jumping away)
    vec2 dir2D = dist > 0.001 ? toPanel / dist : vec2(0.0, 1.0);
    vec3 interactAxis = normalize(vec3(-dir2D.y, dir2D.x, 0.08));
    float interactAngle = totalInfluence * 0.58;

    mat3 rotIdle = rotateAxisAngle(idleAxis, idleAngle);
    mat3 rotInteract = rotateAxisAngle(interactAxis, interactAngle);
    mat3 finalRot = rotInteract * rotIdle;

    // Subtle z elevation + opening emergence scale
    float scaleFactor = mix(0.84, 1.0, uEmerge);
    vec3 localPos = finalRot * (position * scaleFactor);
    float zLift = (waveA * 0.08 + waveB * 0.05) + totalInfluence * 0.26 - (1.0 - uEmerge) * 0.35;

    vec3 worldPos = aCenter + localPos + vec3(0.0, 0.0, zLift);
    vec3 worldNorm = normalize(finalRot * normal);

    vNormal = worldNorm;
    vWorldPos = worldPos;
    vInfluence = totalInfluence;
    vTone = aTone;
    vDepthShade = clamp(0.5 + zLift * 0.7, 0.0, 1.0);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
  }
`;

export const kineticFragmentShader = /* glsl */ `
  uniform vec3 uCameraPos;
  uniform float uEmerge;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vInfluence;
  varying float vTone;
  varying float vDepthShade;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(uCameraPos - vWorldPos);

    // Directional studio key light + subtle warm rim light
    vec3 keyDir = normalize(vec3(0.55, 0.72, 0.85));
    vec3 rimDir = normalize(vec3(-0.65, -0.35, 0.55));

    float NdotL = max(dot(N, keyDir), 0.0);
    float NdotR = max(dot(N, rimDir), 0.0);

    // Half-vector specular for metallic satin sheen
    vec3 H = normalize(keyDir + V);
    float spec = pow(max(dot(N, H), 0.0), 38.0);
    float broadSpec = pow(max(dot(N, H), 0.0), 10.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

    // Mindlooms material palette: matte black ceramic, satin charcoal, platinum, warm porcelain, brushed copper
    vec3 cBlackCeramic = vec3(0.067, 0.067, 0.067);   // #111111
    vec3 cCharcoal     = vec3(0.161, 0.169, 0.157);   // #292B28
    vec3 cPorcelain    = vec3(0.925, 0.914, 0.894);   // #ECE9E4
    vec3 cPlatinum     = vec3(0.840, 0.835, 0.815);   // #D6D5D0
    vec3 cCopper       = vec3(0.659, 0.365, 0.227);   // #A85D3A
    vec3 cChampagne    = vec3(0.851, 0.773, 0.667);   // #D9C5AA

    // Select restrained architectural base material per panel
    vec3 baseColor = cCharcoal;
    if (vTone < 0.32) {
      baseColor = cBlackCeramic;
    } else if (vTone < 0.64) {
      baseColor = cCharcoal;
    } else if (vTone < 0.86) {
      baseColor = cPlatinum;
    } else if (vTone < 0.95) {
      baseColor = cPorcelain;
    } else {
      baseColor = mix(cCharcoal, cCopper, 0.65);
    }

    // Subtle idle ambient occlusion & bevel lighting
    float ao = mix(0.72, 1.04, vDepthShade);
    vec3 lit = baseColor * (0.42 + 0.68 * NdotL) * ao;

    // Metallic rim & satin highlight
    lit += cPlatinum * broadSpec * 0.14;
    lit += cChampagne * NdotR * 0.12;

    // Interactive brushed copper & champagne reflection response
    float copperMask = clamp(vInfluence * 0.88 + spec * 0.45 * vInfluence, 0.0, 1.0);
    vec3 copperHighlight = mix(cCopper, cChampagne, clamp(spec * 1.4 + fresnel * 0.5, 0.0, 1.0));
    lit = mix(lit, lit * 0.7 + copperHighlight * 0.72, copperMask * 0.82);
    lit += copperHighlight * spec * (0.35 + 0.55 * vInfluence);
    lit += cChampagne * fresnel * (0.08 + 0.22 * vInfluence);

    // Deeper directional shadow contrast on tilted panels
    lit *= mix(1.0, 0.88 + 0.22 * NdotL, clamp(vInfluence, 0.0, 1.0));

    gl_FragColor = vec4(lit, uEmerge);
  }
`;

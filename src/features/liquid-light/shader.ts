// A single oversized triangle. UV origin is the top left, matching pointer events.
export const vertex = `#version 300 es
out vec2 uv;
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x,1.-p.y);
  gl_Position = vec4(p*2.-1.,0.,1.);
}`;

export const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 frag;
uniform float time, mobile;
uniform vec4 touch; // normalized center, wave age and initial impulse
uniform float aspect;
const vec3 copper = vec3(.80,.38,.17);
const vec3 warm = vec3(1.,.91,.79);

float glow(float x){return 1./(1.+x*x);}

// Reflected studio panels and narrow area lights. Offset the horizon to
// break the symmetry between the polished outer edge and the inner fold.
vec3 studio(vec3 r, float phase){
  float x = r.x, y = r.y+.28*x+.12*sin(4.*x+phase);
  float key = smoothstep(.10,.22,y)*(1.-smoothstep(.28,.87,y));
  float fill = glow((y+.54)*5.)*(.55+.42*r.z);
  vec3 c=vec3(.048,.052,.055)+vec3(.94,.95,.94)*key+warm*fill;
  c+=.6*warm*glow(48.*(y-.105));
  c+=.48*glow(35.*(y+.27))*smoothstep(-.5,.3,x);
  c+=copper*(glow(12.*(y+.78))+.67*glow(45.*(y+.80)))*smoothstep(-.8,.5,-x);
  c+=.45*glow(14.*(x+.77))*smoothstep(.0,.6,r.z);
  return c;
}
void main(){
  float t=time*.177;
  vec2 delta=(uv-touch.xy)*vec2(aspect,1.);
  float d=length(delta);
  float wave=d-touch.z*.42;
  float energy=touch.w*exp(-2.45*touch.z);
  float pulse=energy*(glow(wave*10.)*sin(wave*49.)+.6*glow(d*9.));
  vec2 p=uv+delta/max(d,.05)*pulse*.032;
  p=mix(vec2(p.x*.89+.145,p.y*.93+.04),vec2(p.x*.91+.122,p.y*.79+.116),mobile);
  vec2 a=p-vec2(.59,.52);
  float angle=1.44*exp(-7.7*dot(a,a))+.20*sin(t*.74+4.*a.y);
  vec2 q=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*a;
  float x=q.x,y=q.y;
  float v=y+.66*x+.062*sin(x*9.+t)+.029*sin(12.*y-t*.84);
  float u=x-.6*y+.08*sin(5.*x+3.*y+t*.53);
  float width=.248+.105*sin(u*6.+t*.79);
  float edge=width-sqrt(v*v+.0014);
  float seam=v-.067*sin(6.*u+t*.8)-.01;

  // Differentiate the rolling folds in material space. Taking screen-space
  // derivatives of the final height would quantize thin glints into 2px blocks.
  float a1=10.*v+1.7*sin(3.*u+t*.67);
  float a2=18.*v+4.*u+.7*cos(t+u*9.);
  float a3=31.*v-6.*u+t*.36;
  float ds=.046*seam/pow(seam*seam+.000035,.75)+.38*cos(43.*seam+sin(9.*u-t))+
    .16*cos(73.*seam+2.*cos(5.*u+t));
  float bevel=.106/sqrt(max(.00015,edge));
  float du=bevel*.63*cos(u*6.+t*.79)+.24*cos(a1)*cos(3.*u+t*.67)
    +.022*cos(a2)*(4.-6.3*sin(t+u*9.))-.035*cos(a3)-.402*cos(6.*u+t*.8)*ds;
  float dv=-bevel*v/sqrt(v*v+.0014)+.46*cos(a1)+.40*cos(a2)+.18*cos(a3)+ds;
  vec2 grad=vec2((du*dFdx(u)+dv*dFdx(v))/dFdx(uv.x),
                 (du*dFdy(u)+dv*dFdy(v))/dFdy(uv.y));
  vec3 n=normalize(vec3(-grad,1.));
  vec3 eye=vec3(0.,0.,-1.);
  vec3 r=reflect(eye,n);
  vec3 ray=refract(eye,n,.69);
  float fres=pow(1.-n.z,3.);
  vec3 col=studio(r,t*.84);
  vec3 inner=studio(normalize(ray+vec3(.23,.33,.8)),t*.56+u);
  float glass=.5+.5*sin(6.*u-8.*v+.94*cos(t*.71));
  col=mix(col,inner,.33*glass*(1.-fres));
  float line=edge-.035-.02*cos(10.*u+t);
  col+=copper*(glow(60.*line)*.7+glow(450.*line))*(.42+.58*glass);
  col*=.77+.23*smoothstep(.01,.2,abs(seam));
  col+=warm*fres*.32+abs(pulse)*copper;
  vec3 ground=vec3(1.)-vec3(.14,.15,.16)*glow((edge+.015)*12.)*smoothstep(-.26,.05,edge);
  // Outer clear lip catches the studio light and casts a soft contact shadow.
  float lip=edge+.047+.037*cos(u*8.-t*.5);
  vec3 rim=mix(ground,studio(vec3(r.x,sin(76.*lip+4.*u),r.z),t),.37);
  rim+=warm*glow(lip*190.)*.47+.2*copper*glow((lip-.012)*140.);
  float aa=max(fwidth(edge),.0007);
  ground=mix(ground,rim,smoothstep(-aa,aa,lip));
  col=mix(ground,col,smoothstep(-aa,aa,edge));
  float mask=mix(smoothstep(0.,.15,uv.y)*smoothstep(0.,.17,1.-uv.y),
                 smoothstep(0.,.18,uv.y)*smoothstep(0.,.16,1.-uv.y),mobile);
  frag=vec4(mix(vec3(1.),col,mask),1.);
}`;

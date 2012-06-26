// reflect.frag

varying vec3 r;  // 視線の反射ベクトル

void main(void)
{
  gl_FragColor = vec4(step(0.5, fract(2.0 * r.z / r.y)));
  //gl_FragColor = vec4(step(0.5, fract(2.0 * atan(r.z, r.y))));
}

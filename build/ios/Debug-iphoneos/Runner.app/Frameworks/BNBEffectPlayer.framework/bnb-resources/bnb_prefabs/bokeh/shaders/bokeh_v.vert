#include <bnb/glsl.vert>

BNB_LAYOUT_LOCATION(0)
BNB_IN vec3 attrib_pos;

BNB_OUT(0)
vec2 var_uv;
BNB_OUT(1)
vec2 ps;

void main()
{
    vec2 v = attrib_pos.xy;
    gl_Position = vec4(v, 0.f, 1.f);
    var_uv = v * 0.5f + 0.5f;

#ifdef BNB_VK_1
    var_uv.y = 1.f - var_uv.y;
#endif

    ps = vec2(bnb_SCREEN.y * bnb_SCREEN.z * (1.f / 640.f), 1.f / 640.f);
}

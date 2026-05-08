#include <bnb/glsl.vert>

BNB_LAYOUT_LOCATION(0)
BNB_IN vec3 attrib_pos;

BNB_OUT(0)
vec4 var_uv;

void main()
{
    vec2 v = attrib_pos.xy;
    gl_Position = vec4(v, 0.f, 1.f);
    var_uv.xy = v * 0.5f + 0.5f;

#ifdef BNB_VK_1
    var_uv.y = 1.f - var_uv.y;
#endif

    mat3 basis = mat3(background_nn_transform);
    var_uv.zw = vec2(vec3(v, 1.f) * basis);
    var_uv.w += 0.5f / 256.f;
}

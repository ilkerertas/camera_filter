#include <bnb/glsl.vert>
#include <bnb/decode_int1010102.glsl>

BNB_LAYOUT_LOCATION(0)
BNB_IN vec3 attrib_pos;
BNB_LAYOUT_LOCATION(3)
BNB_IN vec2 attrib_uv;
BNB_LAYOUT_LOCATION(4)
BNB_IN uvec4 attrib_bones;

#ifndef BNB_1_BONE
BNB_LAYOUT_LOCATION(5)
BNB_IN vec4 attrib_weights;
#endif

BNB_DECLARE_SAMPLER_2D(0, 1, bnb_BONES);

#include <bnb/morph_transform.glsl>
#include <bnb/get_bone.glsl>
#include <bnb/anim_transform.glsl>

void main()
{
    mat4 m = bnb_get_transform();
    vec3 vpos = attrib_pos;
    vpos = vec3(vec4(vpos, 1.) * m);
    gl_Position = bnb_MVP * vec4(vpos, 1.);
}
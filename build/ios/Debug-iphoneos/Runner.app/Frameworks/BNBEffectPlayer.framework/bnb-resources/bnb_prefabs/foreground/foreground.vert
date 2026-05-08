#include <bnb/glsl.vert>
#include <bnb/transform_uv.glsl>

BNB_LAYOUT_LOCATION(0)
BNB_IN vec2 attrib_pos;

BNB_OUT(0)
vec2 var_uv;

BNB_DECLARE_SAMPLER_2D(0, 1, tex_foreground);
BNB_DECLARE_SAMPLER_2D(2, 3, vid_foreground);

#ifdef BNB_VK_1
const float degrees_to_radians = 0.017453292f;
#else
const float degrees_to_radians = -0.017453292f;
#endif

void main()
{
    var_uv = attrib_pos * 0.5 + 0.5;

#ifdef BNB_VK_1
    var_uv.y = 1. - var_uv.y;
#endif

    gl_Position = vec4(attrib_pos, 0., 1.);

    vec2 fg_texture_size = foreground_input_mask.x * vec2(textureSize(BNB_SAMPLER_2D(tex_foreground), 0)) + foreground_input_mask.x * vec2(textureSize(BNB_SAMPLER_2D(vid_foreground), 0));

    if (fg_texture_size.x < 1.0 || fg_texture_size.y < 1.0) {
        fg_texture_size = bnb_SCREEN.xy;
    }

    var_uv = bnb_rotate_uv(var_uv, degrees_to_radians * foreground_rotation_mode.x);
    var_uv = bnb_contain_uv(var_uv, fg_texture_size, foreground_rotation_mode.y, foreground_rotation_mode.x);

#ifndef BNB_VK_1
    var_uv.y = 1. - var_uv.y;
#endif
}

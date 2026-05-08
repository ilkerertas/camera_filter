#include <bnb/glsl.frag>
#include <bnb/guided_filter/common.glsl>

BNB_IN(0)
vec2 var_uv;

BNB_DECLARE_SAMPLER_2D(0, 1, ab);
BNB_DECLARE_SAMPLER_2D(2, 3, s_src_texture);

void main()
{
    int radius = bnb_radius;
    float kernel_scaler = bnb_kernel_area;
    if (bnb_SCREEN.x < 1280.f) {
        radius = max(1, int(float(radius) * bnb_SCREEN.x / 1280.f));
        kernel_scaler = float(2 * radius + 1);
    }
    kernel_scaler = 1.f / kernel_scaler;

    vec4 sum = vec4(0.f);
    ivec2 tex_size = textureSize(BNB_SAMPLER_2D(ab), 0);
    ivec2 coord = ivec2(vec2(tex_size) * var_uv);

    for (int y = -radius; y <= radius; ++y) {
        sum += texelFetch(BNB_SAMPLER_2D(ab), clamp(coord + ivec2(0, y), ivec2(0), tex_size - ivec2(1)), 0);
    }

    sum *= kernel_scaler;

    vec4 source_camera = textureLod(BNB_SAMPLER_2D(s_src_texture), var_uv, 0.f);
    float fg_mask = clamp(dot(sum.rgb, source_camera.rgb) + sum.a, 0.f, 1.f);
    fg_mask = bnb_cut_and_rescale(fg_mask, bnb_cut, bnb_cut_pow);

    bnb_FragColor = vec4(source_camera.rgb, fg_mask);
}

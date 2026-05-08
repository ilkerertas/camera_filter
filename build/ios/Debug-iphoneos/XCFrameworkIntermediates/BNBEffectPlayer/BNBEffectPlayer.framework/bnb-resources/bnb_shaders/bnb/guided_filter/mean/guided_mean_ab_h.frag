#include <bnb/glsl.frag>
#include <bnb/guided_filter/common.glsl>

BNB_IN(0)
vec2 var_uv;

BNB_DECLARE_SAMPLER_2D(0, 1, ab);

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
    ivec2 coord = ivec2(var_uv * vec2(tex_size));

    for (int x = -radius; x <= radius; ++x) {
        sum += texelFetch(BNB_SAMPLER_2D(ab), clamp(coord + ivec2(x, 0), ivec2(0), tex_size - ivec2(1)), 0);
    }

    bnb_FragColor = sum * kernel_scaler;
}

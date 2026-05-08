#include <bnb/glsl.frag>
#include <bnb/guided_filter/common.glsl>

BNB_IN(0)
vec2 var_uv;

BNB_DECLARE_SAMPLER_2D(0, 1, s_horiz_sums0);
BNB_DECLARE_SAMPLER_2D(2, 3, s_horiz_sums1);
BNB_DECLARE_SAMPLER_2D(4, 5, s_horiz_sums2);
BNB_DECLARE_SAMPLER_2D(6, 7, s_horiz_sums3);

void main()
{
    int radius = bnb_radius;
    float kernel_scaler = bnb_kernel_area;
    if (bnb_SCREEN.x < 1280.f) {
        radius = max(1, int(float(radius) * bnb_SCREEN.x / 1280.f));
        kernel_scaler = float(2 * radius + 1);
    }
    kernel_scaler = 1.f / kernel_scaler;

    vec3 sum_I = vec3(0.f);
    float sum_p = 0.f;
    vec3 sum_Ip = vec3(0.f);

    float sum_rr = 0.f, sum_rg = 0.f, sum_rb = 0.f;
    float sum_gg = 0.f, sum_gb = 0.f, sum_bb = 0.f;

    ivec2 tex_size0 = textureSize(BNB_SAMPLER_2D(s_horiz_sums0), 0);
    ivec2 tex_size1 = textureSize(BNB_SAMPLER_2D(s_horiz_sums1), 0);
    ivec2 tex_size2 = textureSize(BNB_SAMPLER_2D(s_horiz_sums2), 0);
    ivec2 tex_size3 = textureSize(BNB_SAMPLER_2D(s_horiz_sums3), 0);

    ivec2 coord0 = ivec2(var_uv * vec2(tex_size0));
    ivec2 coord1 = ivec2(var_uv * vec2(tex_size1));
    ivec2 coord2 = ivec2(var_uv * vec2(tex_size2));
    ivec2 coord3 = ivec2(var_uv * vec2(tex_size3));

    for (int y = -radius; y <= radius; ++y) {
        vec4 h0 = texelFetch(BNB_SAMPLER_2D(s_horiz_sums0), clamp(coord0 + ivec2(0, y), ivec2(0), tex_size0 - ivec2(1)), 0);
        vec4 h1 = texelFetch(BNB_SAMPLER_2D(s_horiz_sums1), clamp(coord1 + ivec2(0, y), ivec2(0), tex_size1 - ivec2(1)), 0);
        vec4 h2 = texelFetch(BNB_SAMPLER_2D(s_horiz_sums2), clamp(coord2 + ivec2(0, y), ivec2(0), tex_size2 - ivec2(1)), 0);
        vec2 h3 = texelFetch(BNB_SAMPLER_2D(s_horiz_sums3), clamp(coord3 + ivec2(0, y), ivec2(0), tex_size3 - ivec2(1)), 0).rg;

        sum_I += h0.rgb;
        sum_p += h0.a;
        sum_Ip += h1.rgb;

        sum_rr += h2.r;
        sum_rg += h2.g;
        sum_rb += h2.b;
        sum_gg += h2.a;
        sum_gb += h3.r;
        sum_bb += h3.g;
    }

    vec3 mean_I = sum_I * kernel_scaler;
    float mean_p = sum_p * kernel_scaler;
    vec3 mean_Ip = sum_Ip * kernel_scaler;

    float rr = max(0.f, sum_rr * kernel_scaler - mean_I.r * mean_I.r);
    float rg = max(0.f, sum_rg * kernel_scaler - mean_I.r * mean_I.g);
    float rb = max(0.f, sum_rb * kernel_scaler - mean_I.r * mean_I.b);
    float gg = max(0.f, sum_gg * kernel_scaler - mean_I.g * mean_I.g);
    float gb = max(0.f, sum_gb * kernel_scaler - mean_I.g * mean_I.b);
    float bb = max(0.f, sum_bb * kernel_scaler - mean_I.b * mean_I.b);

    mat3 sigma = mat3(
        rr + bnb_eps, rg, rb, rg, gg + bnb_eps, gb, rb, gb, bb + bnb_eps
    );

    vec3 cov_Ip = mean_Ip - mean_I * mean_p;
    vec3 a = inverse(sigma) * cov_Ip;
    float b = mean_p - dot(a, mean_I);

    bnb_FragColor = vec4(a, b);
}

#include <bnb/glsl.frag>
#include <bnb/guided_filter/common.glsl>

BNB_IN(0)
vec2 var_uv;

BNB_DECLARE_SAMPLER_2D(0, 1, s_src_texture);

// bnb_FragColor                    // sum_I, sum_p
layout(location = 1) out vec4 out1; // sum_Ip.rgb, 1.f
layout(location = 2) out vec4 out2; // rr, rg, rb, gg
layout(location = 3) out vec4 out3; // gb, bb, 1.f, 1.f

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

    ivec2 tex_size = textureSize(BNB_SAMPLER_2D(s_src_texture), 0);
    ivec2 coord = ivec2(var_uv * vec2(tex_size));

    for (int x = -radius; x <= radius; ++x) {
        vec4 tex = texelFetch(BNB_SAMPLER_2D(s_src_texture), clamp(coord + ivec2(x, 0), ivec2(0), tex_size - ivec2(1)), 0);
        vec3 I_val = tex.rgb;
        float p_val = bnb_smooth_binarize(tex.a, 0.2, 0.005);

        sum_I += I_val;
        sum_p += p_val;
        sum_Ip += I_val * p_val;

        sum_rr += I_val.r * I_val.r;
        sum_rg += I_val.r * I_val.g;
        sum_rb += I_val.r * I_val.b;
        sum_gg += I_val.g * I_val.g;
        sum_gb += I_val.g * I_val.b;
        sum_bb += I_val.b * I_val.b;
    }

    bnb_FragColor = vec4(sum_I * kernel_scaler, sum_p * kernel_scaler);
    out1 = vec4(sum_Ip * kernel_scaler, 1.f);
    out2 = vec4(sum_rr * kernel_scaler, sum_rg * kernel_scaler, sum_rb * kernel_scaler, sum_gg * kernel_scaler);
    out3 = vec4(sum_gb * kernel_scaler, sum_bb * kernel_scaler, 1.f, 1.f);
}

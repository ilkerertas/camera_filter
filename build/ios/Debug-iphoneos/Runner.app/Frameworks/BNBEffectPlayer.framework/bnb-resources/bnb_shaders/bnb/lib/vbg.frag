#include <bnb/glsl.frag>
#include <bnb/mediump.glsl>

precision highp float;
precision highp int;

BNB_IN(0)
vec2 var_uv;
BNB_IN(1)
vec2 var_bg_uv;

BNB_DECLARE_SAMPLER_2D(0, 1, s_bg_texture);
BNB_DECLARE_SAMPLER_2D(2, 3, s_src_texture);

bool is_blend_default()
{
    // == 0
    return vbg_blend_mode.x < 0.5;
}

bool is_blend_screen()
{
    // == 1
    return vbg_blend_mode.x > 0.0 && vbg_blend_mode.x < 1.5;
}

bool is_blend_split_alpha()
{
    // == 2
    return vbg_blend_mode.x > 1.5 && vbg_blend_mode.x < 2.5;
}

bool is_blend_multiply()
{
    // == 3
    return vbg_blend_mode.x > 2.5 && vbg_blend_mode.x < 3.5;
}

float blend_screen(float base, float blend)
{
    return 1.0 - ((1.0 - base) * (1.0 - blend));
}

vec3 blend_screen(vec3 base, vec3 blend)
{
    return vec3(
        blend_screen(base.r, blend.r),
        blend_screen(base.g, blend.g),
        blend_screen(base.b, blend.b)
    );
}

vec3 blend_screen(vec3 base, vec3 blend, float opacity)
{
    return blend_screen(base, blend) * opacity + base * (1.0 - opacity);
}

float blend_multiply(float base, float blend)
{
    return base * blend;
}

vec3 blend_multiply(vec3 base, vec3 blend)
{
    return vec3(
        blend_multiply(base.r, blend.r),
        blend_multiply(base.g, blend.g),
        blend_multiply(base.b, blend.b)
    );
}

vec3 blend_multiply(vec3 base, vec3 blend, float opacity)
{
    return blend_multiply(base, blend) * opacity + base * (1.0 - opacity);
}

vec3 use_blend(vec3 base, vec3 blend, float opacity)
{
    if (is_blend_screen()) {
        return blend_screen(base, blend, opacity);
    }
    if (is_blend_multiply()) {
        return blend_multiply(base, blend, opacity);
    }
    // `split_alpha` or `default`:
    return mix(base, blend, opacity);
}

vec3 get_vbg()
{
    vec2 bg_uv = var_bg_uv;
    if (is_blend_split_alpha()) {
        bg_uv.x *= 0.5;
    }
    return textureLod(BNB_SAMPLER_2D(s_bg_texture), bg_uv, 0.f).rgb;
}

float get_vbg_alpha()
{
    vec2 bg_uv = var_bg_uv;
    if (is_blend_split_alpha()) {
        bg_uv.x = bg_uv.x * 0.5 + 0.5;
        return textureLod(BNB_SAMPLER_2D(s_bg_texture), bg_uv, 0.f).r;
    }
    return textureLod(BNB_SAMPLER_2D(s_bg_texture), bg_uv, 0.f).a;
}

void main()
{
    vec4 source_camera = textureLod(BNB_SAMPLER_2D(s_src_texture), var_uv, 0.f);
    vec3 source_vbg = get_vbg();
    float vbg_alpha = get_vbg_alpha();

    float bg_mask = 1.f - source_camera.a;

    float is_custom_clear_color = vbg_use_clear_color.r;

    vec2 uv_coeff = step(vec2(0.0, 0.0), var_bg_uv) - step(vec2(1., 1.), var_bg_uv);
    float texture_border = uv_coeff.x * uv_coeff.y;

    vec3 out_color;

    if (is_custom_clear_color > 0.5f) {
        // custom_clear_color was set
        out_color = mix(source_camera.rgb, vbg_clear_color.rgb, bg_mask);
        out_color = use_blend(
            out_color,
            source_vbg * texture_border,
            bg_mask * vbg_alpha * texture_border
        );
    } else {
        out_color = use_blend(
            source_camera.rgb,
            source_vbg * texture_border,
            bg_mask * vbg_alpha
        );
    }

    float complete_mask = clamp(bg_mask - (1.f - vbg_alpha), 0.f, 1.f);
    float out_alpha = clamp(
        vbg_tex_size_a.w * vbg_alpha, (1.f - complete_mask), 1.f
    );

    bnb_FragColor = vec4(out_color, out_alpha);
}

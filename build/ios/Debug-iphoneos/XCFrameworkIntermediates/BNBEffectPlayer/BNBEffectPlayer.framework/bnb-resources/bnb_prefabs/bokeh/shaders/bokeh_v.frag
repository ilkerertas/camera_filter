#include <bnb/glsl.frag>

BNB_IN(0)
vec2 var_uv;
BNB_IN(1)
vec2 ps;

BNB_DECLARE_SAMPLER_2D(0, 1, bg_masked);

void main()
{
    const float hdr_curve = 8.f;
    int samples = int(bokeh_samples.x);
    int angle_samples = 3 * samples;
    float angle_inc = 6.28318530717958647693 / float(angle_samples);
    float dcos = cos(angle_inc);
    float dsin = sin(angle_inc);
    int offset_samples = samples;

    float alpha = BNB_TEXTURE_2D(BNB_SAMPLER_2D(bg_masked), var_uv).w;

    vec3 col = vec3(0.f);
    float accum = 0.f;
    vec2 r = vec2(1.f, 0.f);

    for (int a = 0; a < angle_samples; ++a) {
        vec2 rps = ps * r;
        r = vec2(r.x * dcos - r.y * dsin, r.x * dsin + r.y * dcos);

        for (int o = 1; o < offset_samples; ++o) {
            vec4 s = BNB_TEXTURE_2D(BNB_SAMPLER_2D(bg_masked), var_uv + rps * float(o));
            s.w *= float(o * o);
            col += pow(s.xyz, vec3(hdr_curve)) * s.w;
            accum += s.w;
        }
    }

    // if( accum != 0. )
    col /= accum;
    bnb_FragColor = vec4(pow(col, vec3(1.f / hdr_curve)), alpha);
}

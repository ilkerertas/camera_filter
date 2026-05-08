#include <bnb/glsl.frag>
#include <bnb/mediump.glsl>

BNB_IN(0)
vec2 var_uv;
BNB_IN(1)
vec3 var_t;
BNB_IN(2)
vec3 var_b;
BNB_IN(3)
vec3 var_n;
BNB_IN(4)
vec3 var_v;

BNB_DECLARE_SAMPLER_2D(0, 1, base_color);
BNB_DECLARE_SAMPLER_2D(2, 3, metallic_roughness);
BNB_DECLARE_SAMPLER_2D(4, 5, normal);
BNB_DECLARE_SAMPLER_CUBE(6, 7, tex_ibl_diff);
BNB_DECLARE_SAMPLER_CUBE(8, 9, tex_ibl_spec);
BNB_DECLARE_SAMPLER_2D(12, 13, emissive);

#include <bnb/pbr.glsl>

void main()
{
    vec4 base_opacity = texture(BNB_SAMPLER_2D(base_color), var_uv);

    vec3 base = bnb_g2l(base_opacity.xyz);
    float opacity = base_opacity.w;

    vec3 mrao = texture(BNB_SAMPLER_2D(metallic_roughness), var_uv).xyz;

    float metallic = mrao.z;
    float roughness = mrao.y;
    float ao = mrao.x;

    vec3 N = normalize(mat3(var_t, var_b, var_n) * (texture(BNB_SAMPLER_2D(normal), var_uv).xyz * 2. - 1.));
    N *= gl_FrontFacing ? 1. : -1.;

    bnb_roughness_aa(N, roughness);

    vec3 V = normalize(-var_v);
    float cN_V = max(0., dot(N, V));
    vec3 R = reflect(-V, N);

    vec3 F0 = mix(vec3(0.04), base, metallic);

    vec3 F = bnb_fresnel_schlick_roughness(cN_V, F0, roughness);
    vec3 kD = (1. - F) * (1. - metallic);

    vec3 diffuse = texture(BNB_SAMPLER_CUBE(tex_ibl_diff), N).xyz * base;

    const float MAX_REFLECTION_LOD = 7.; // number of mip levels in tex_ibl_spec
    vec3 prefilteredColor = textureLod(BNB_SAMPLER_CUBE(tex_ibl_spec), R, roughness * MAX_REFLECTION_LOD).xyz;
    vec2 brdf = bnb_brdf_approx(roughness, cN_V);
    vec3 specular = prefilteredColor * (F0 * brdf.x + brdf.y);

    vec3 color = (kD * diffuse * ao + specular);

    color += bnb_g2l(texture(BNB_SAMPLER_2D(emissive), var_uv).xyz);

#if defined BNB_HAS_PARAM_bnb_light_rad0 && defined BNB_HAS_PARAM_bnb_light_dir0
    float ggx2 = bnb_geometry_schlick_GGX(cN_V, roughness);
    color += bnb_pbr_light(bnb_light_rad0, bnb_light_dir0, N, V, base, roughness, metallic, cN_V, F0, ggx2);
    #if defined BNB_HAS_PARAM_bnb_light_rad1 && defined BNB_HAS_PARAM_bnb_light_dir1
    color += bnb_pbr_light(bnb_light_rad1, bnb_light_dir1, N, V, base, roughness, metallic, cN_V, F0, ggx2);
        #if defined BNB_HAS_PARAM_bnb_light_rad2 && defined BNB_HAS_PARAM_bnb_light_dir2
    color += bnb_pbr_light(bnb_light_rad2, bnb_light_dir2, N, V, base, roughness, metallic, cN_V, F0, ggx2);
            #if defined BNB_HAS_PARAM_bnb_light_rad3 && defined BNB_HAS_PARAM_bnb_light_dir3
    color += bnb_pbr_light(bnb_light_rad3, bnb_light_dir3, N, V, base, roughness, metallic, cN_V, F0, ggx2);
            #endif
        #endif
    #endif
#endif

    bnb_FragColor = vec4(bnb_l2g(color), opacity);
}

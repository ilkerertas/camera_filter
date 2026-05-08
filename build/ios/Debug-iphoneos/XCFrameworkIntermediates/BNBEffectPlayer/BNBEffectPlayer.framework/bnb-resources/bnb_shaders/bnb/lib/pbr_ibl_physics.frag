/**
 * Common frgament sgader declaration. Always make it as first include.
 * Other includes rely on it.
 */


#ifndef BNB_FRAGMENT_SHADER
    #define BNB_FRAGMENT_SHADER

    #ifndef BNB_VERSION_GLSL
        #define BNB_VERSION_GLSL

        #ifdef GL_ES
            #define BNB_GL_ES_3 1
        #else
            #ifdef VULKAN
                #define BNB_VK_1 1
            #else
                #define BNB_GL 1
            #endif
        #endif

    #endif // BNB_VERSION_GLSL

    #ifndef BNB_SAMPLERS_DECLARATION_GLSL
        #define BNB_SAMPLERS_DECLARATION_GLSL


    // clang-format off

#ifdef BNB_VK_1
    #define BNB_DECLARE_SAMPLER_2D(binding_index_1, binding_index_2, sampler_name) layout(set = 1, binding = binding_index_1) uniform texture2D texture_##sampler_name;layout(set = 1, binding = binding_index_2) uniform sampler sampler_##sampler_name

    #define BNB_DECLARE_SAMPLER_2D_ARRAY(binding_index_1, binding_index_2, sampler_name) layout(set = 1, binding = binding_index_1) uniform texture2DArray texture_##sampler_name; layout(set = 1, binding = binding_index_2) uniform sampler sampler_##sampler_name

    #define BNB_DECLARE_SAMPLER_CUBE(binding_index_1, binding_index_2, sampler_name) layout(set = 1, binding = binding_index_1) uniform textureCube texture_##sampler_name;layout(set = 1, binding = binding_index_2) uniform sampler sampler_##sampler_name

    #define BNB_DECLARE_SAMPLER_3D(binding_index_1, binding_index_2, sampler_name) layout(set = 1, binding = binding_index_1) uniform texture3D texture_##sampler_name; layout(set = 1, binding = binding_index_2) uniform sampler sampler_##sampler_name

    #define BNB_DECLARE_SAMPLER_2D_ARGUMENT(arg_name) texture2D texture_##arg_name, sampler sampler_##arg_name
    #define BNB_DECLARE_SAMPLER_2D_ARRAY_ARGUMENT(arg_name) texture2DArray texture_##arg_name, sampler sampler_##arg_name
    #define BNB_DECLARE_SAMPLER_CUBE_ARGUMENT(arg_name) textureCube texture_##arg_name, sampler sampler_##arg_name
    #define BNB_DECLARE_SAMPLER_3D_ARGUMENT(arg_name) texture3D texture_##arg_name, sampler sampler_##arg_name

    #define BNB_PASS_SAMPLER_ARGUMENT(arg_name) texture_##arg_name, sampler_##arg_name

#else
    #define BNB_DECLARE_SAMPLER_2D(binding_index_1, binding_index_2, sampler_name) uniform sampler2D sampler_name
    #define BNB_DECLARE_SAMPLER_2D_ARRAY(binding_index_1, binding_index_2, sampler_name) uniform sampler2DArray sampler_name
    #define BNB_DECLARE_SAMPLER_CUBE(binding_index_1, binding_index_2, sampler_name) uniform samplerCube sampler_name
    #define BNB_DECLARE_SAMPLER_3D(binding_index_1, binding_index_2, sampler_name) uniform sampler3D sampler_name

    #define BNB_DECLARE_SAMPLER_2D_ARGUMENT(arg_name) sampler2D arg_name
    #define BNB_DECLARE_SAMPLER_2D_ARRAY_ARGUMENT(arg_name) sampler2DArray arg_name
    #define BNB_DECLARE_SAMPLER_CUBE_ARGUMENT(arg_name) samplerCube arg_name
    #define BNB_DECLARE_SAMPLER_3D_ARGUMENT(arg_name) sampler3D arg_name

    #define BNB_PASS_SAMPLER_ARGUMENT(arg_name) arg_name
#endif

#define BNB_DECLARE_SAMPLER_VIDEO(binding_index_1, binding_index_2, sampler_name) BNB_DECLARE_SAMPLER_2D(binding_index_1, binding_index_2, sampler_name)

    // clang-format on

    #endif // BNB_SAMPLERS_DECLARATION_GLSL

    #ifndef BNB_TEXTURES_LOOKUP_GLSL
        #define BNB_TEXTURES_LOOKUP_GLSL

        #define BNB_TEXTURE_2D(s, uv) texture(s, vec2(uv)) // NOTE: effect converter reqiure cast uv to vec2
        #define BNB_TEXTURE_2D_ARRAY texture
        #define BNB_TEXTURE_2D_LOD textureLod
        #define BNB_TEXEL_FETCH_2D texelFetch
        #define BNB_TEXTURE_CUBE texture
        #define BNB_TEXTURE_CUBE_LOD textureLod
        #define BNB_TEXTURE_3D texture
        #define BNB_TEXTURE_3D_LOD textureLod
        #define BNB_CENTROID centroid

        #if defined(BNB_GL_ES_3) || defined(BNB_GL)
            #define BNB_SAMPLER_2D(sampler_name) sampler_name
            #define BNB_SAMPLER_2D_ARRAY(sampler_name) sampler_name
            #define BNB_SAMPLER_CUBE(sampler_name) sampler_name
            #define BNB_SAMPLER_3D(sampler_name) sampler_name
        #elif defined(BNB_VK_1)
            #define BNB_SAMPLER_2D(sampler_name) sampler2D(texture_##sampler_name, sampler_##sampler_name)
            #define BNB_SAMPLER_2D_ARRAY(sampler_name) sampler2DArray(texture_##sampler_name, sampler_##sampler_name)
            #define BNB_SAMPLER_CUBE(sampler_name) samplerCube(texture_##sampler_name, sampler_##sampler_name)
            #define BNB_SAMPLER_3D(sampler_name) sampler3D(texture_##sampler_name, sampler_##sampler_name)
        #endif

    #endif // BNB_TEXTURES_LOOKUP_GLSL

//---------- In-out ----------

    #if defined(BNB_GL_ES_3) || defined(BNB_GL)
        #define BNB_IN(l) in
    #else
        #define BNB_IN(l) layout(location = l) in
    #endif

    #define BNB_CENTROID centroid
// declare out color
layout(location = 0) out vec4 bnb_FragColor;
#endif // BNB_FRAGMENT_SHADER

precision mediump int;
precision mediump float;
precision mediump sampler2D;
precision mediump samplerCube;
precision mediump sampler2DArray;
precision mediump sampler3D;

#ifndef BNB_PBR_GLSL
    #define BNB_PBR_GLSL

// gamma to linear
vec3 bnb_g2l(vec3 g)
{
    return g * (g * (g * 0.305306011 + 0.682171111) + 0.012522878);
}

// combined hdr to ldr and linear to gamma
vec3 bnb_l2g(vec3 l)
{
    return sqrt(1.33 * (1. - exp(-l))) - 0.03;
}

vec3 bnb_fresnel_schlick_roughness(float prod, vec3 F0, float roughness)
{
    return F0 + (max(F0, 1. - roughness) - F0) * pow(1. - prod, 5.);
}

vec2 bnb_brdf_approx(float Roughness, float NoV)
{
    const vec4 c0 = vec4(-1., -0.0275, -0.572, 0.022);
    const vec4 c1 = vec4(1., 0.0425, 1.04, -0.04);
    vec4 r = Roughness * c0 + c1;
    float a004 = min(r.x * r.x, exp2(-9.28 * NoV)) * r.x + r.y;
    vec2 AB = vec2(-1.04, 1.04) * a004 + r.zw;
    return AB;
}

vec3 bnb_fresnel_schlick(float prod, vec3 F0)
{
    return F0 + (1. - F0) * pow(1. - prod, 5.);
}

float bnb_distribution_GGX(float cN_H, float roughness, vec3 NxH)
{
    // https://gist.github.com/romainguy/a2e9208f14cae37c579448be99f78f25

    // Walter et al. 2007, "Microfacet Models for Refraction through Rough Surfaces"

    // In mediump, there are two problems computing 1.0 - NoH^2
    // 1) 1.0 - NoH^2 suffers floating point cancellation when NoH^2 is close to 1 (highlights)
    // 2) NoH doesn't have enough precision around 1.0
    // Both problem can be fixed by computing 1-NoH^2 in highp and providing NoH in highp as well

    // However, we can do better using Lagrange's identity:
    //      ||a x b||^2 = ||a||^2 ||b||^2 - (a . b)^2
    // since N and H are unit vectors: ||N x H||^2 = 1.0 - NoH^2
    // This computes 1.0 - NoH^2 directly (which is close to zero in the highlights and has
    // enough precision).
    // Overall this yields better performance, keeping all computations in mediump
    float oneMinusNoHSquared = dot(NxH, NxH);

    float a = cN_H * roughness;
    float k = roughness / (oneMinusNoHSquared + a * a);
    float d = k * k * (1.0 / 3.14159265);
    const float MEDIUMP_FLT_MAX = 65504.0;
    return min(d, MEDIUMP_FLT_MAX);
}

float bnb_geometry_schlick_GGX(float NV, float roughness)
{
    float r = roughness + 1.;
    float k = r * r / 8.;
    return NV / (NV * (1. - k) + k);
}

float bnb_geometry_smith(float cN_L, float ggx2, float roughness)
{
    return bnb_geometry_schlick_GGX(cN_L, roughness) * ggx2;
}

float bnb_diffuse_factor(float n_l, float w)
{
    float w1 = 1. + w;
    return pow(max(0., n_l + w) / w1, w1);
}

vec3 bnb_pbr_light(vec4 radiance_wrap, vec4 dir_pos, vec3 N, vec3 V, vec3 base, float roughness, float metallic, float cN_V, vec3 F0, float ggx2)
{
    vec3 radiance = radiance_wrap.xyz;
    float lwrap = radiance_wrap.w;
    vec3 L = dir_pos.xyz;
    vec3 H = normalize(V + L);
    float N_L = dot(N, L);
    float cN_L = max(0., N_L);

    /* sometimes dot may return value > 1.f, what will cause incorrect result */
    float cN_H = clamp(dot(N, H), 0.f, 1.f);
    float cH_V = clamp(dot(H, V), 0.f, 1.f);

    float NDF = bnb_distribution_GGX(cN_H, roughness * roughness, cross(N, H));
    float G = bnb_geometry_smith(cN_L, ggx2, roughness);
    vec3 F_light = bnb_fresnel_schlick(cH_V, F0);

    vec3 specular = NDF * G * F_light / (4. * cN_V * cN_L + 0.001);

    vec3 kD_light = (1. - F_light) * (1. - metallic);

    vec3 color = (kD_light * base / 3.14159265 + specular) * radiance * bnb_diffuse_factor(N_L, lwrap);

    return color;
}

void bnb_roughness_aa(vec3 N, inout float roughness)
{
    #ifdef BNB_HAS_PARAM_bnb_spec_aa_strength
    float spec_aa_strength = bnb_spec_aa_strength.x;
    #else
    const float spec_aa_strength = 0.5;
    #endif
    vec3 dFdxN = dFdx(N);
    vec3 dFdyN = dFdy(N);
    float curv2 = max(dot(dFdxN, dFdxN), dot(dFdyN, dFdyN));
    float max_rough = clamp(1. - 0.0909 + 0.0909 * log2(spec_aa_strength * curv2), 0., 1.);
    roughness = max(roughness, max_rough);
}

#endif

BNB_IN(0)
vec2 var_uv;
#ifdef BNB_SAMPLER_tex_normal
BNB_IN(1)
vec3 var_t;
BNB_IN(2)
vec3 var_b;
BNB_IN(3)
vec3 var_n;
BNB_IN(4)
vec3 var_v;
#else
BNB_IN(1)
vec3 var_n;
BNB_IN(2)
vec3 var_v;
#endif

BNB_DECLARE_SAMPLER_2D(BNB_SAMPLER_tex_diffuse * 2, BNB_SAMPLER_tex_diffuse * 2 + 1, tex_diffuse);
#ifdef BNB_SAMPLER_tex_normal
BNB_DECLARE_SAMPLER_2D(BNB_SAMPLER_tex_normal * 2, BNB_SAMPLER_tex_normal * 2 + 1, tex_normal);
#endif
#ifdef BNB_SAMPLER_tex_mrao
BNB_DECLARE_SAMPLER_2D(BNB_SAMPLER_tex_mrao * 2, BNB_SAMPLER_tex_mrao * 2 + 1, tex_mrao);
#else
    #ifdef BNB_SAMPLER_tex_metallic
BNB_DECLARE_SAMPLER_2D(BNB_SAMPLER_tex_metallic * 2, BNB_SAMPLER_tex_metallic * 2 + 1, tex_metallic);
    #endif
    #ifdef BNB_SAMPLER_tex_roughness
BNB_DECLARE_SAMPLER_2D(BNB_SAMPLER_tex_roughness * 2, BNB_SAMPLER_tex_roughness * 2 + 1, tex_roughness);
    #endif
#endif
#ifdef BNB_SAMPLER_tex_emi
BNB_DECLARE_SAMPLER_2D(BNB_SAMPLER_tex_emi * 2, BNB_SAMPLER_tex_emi * 2 + 1, tex_emi);
#endif
BNB_DECLARE_SAMPLER_CUBE(BNB_SAMPLER_tex_ibl_diff * 2, BNB_SAMPLER_tex_ibl_diff * 2 + 1, tex_ibl_diff);
BNB_DECLARE_SAMPLER_CUBE(BNB_SAMPLER_tex_ibl_spec * 2, BNB_SAMPLER_tex_ibl_spec * 2 + 1, tex_ibl_spec);

void main()
{
    vec4 base_opacity = texture(BNB_SAMPLER_2D(tex_diffuse), var_uv);

    vec3 base = bnb_g2l(base_opacity.xyz);
    float opacity = base_opacity.w;

#ifdef BNB_SAMPLER_tex_mrao
    vec2 mr = BNB_TEXTURE_2D(BNB_SAMPLER_2D(tex_mrao), var_uv).xy;
    float metallic = mr.x;
    float roughness = mr.y;
#else
    #ifdef BNB_SAMPLER_tex_metallic
    float metallic = texture(BNB_SAMPLER_2D(tex_metallic), var_uv).x;
    #else
    float metallic = 0.;
    #endif
    #ifdef BNB_SAMPLER_tex_roughness
    float roughness = texture(BNB_SAMPLER_2D(tex_roughness), var_uv).x;
    #else
    float roughness = 0.5;
    #endif
#endif

#ifdef BNB_SAMPLER_tex_normal
    vec3 N = normalize(mat3(var_t, var_b, var_n) * (texture(BNB_SAMPLER_2D(tex_normal), var_uv).xyz * 2. - 1.));
#else
    vec3 N = normalize(var_n);
#endif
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

    vec3 color = (kD * diffuse + specular);

#ifdef BNB_SAMPLER_tex_emi
    color += bnb_g2l(texture(BNB_SAMPLER_2D(tex_emi), var_uv).xyz);
#endif

    bnb_FragColor = vec4(bnb_l2g(color), opacity);
}

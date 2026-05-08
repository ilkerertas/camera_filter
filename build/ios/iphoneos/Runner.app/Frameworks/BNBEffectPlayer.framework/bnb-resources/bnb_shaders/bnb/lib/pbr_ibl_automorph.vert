/**
 * Common vertex shader declaration. Always include first. Always
 * include in `main` source only.
 * Other includes rely on it.
 */

#ifndef BNB_VERTEX_SHADER
    #define BNB_VERTEX_SHADER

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

    #define BNB_IN in

    #if defined(BNB_GL_ES_3) || defined(BNB_GL)
        #define BNB_OUT(l) out
        #define BNB_LAYOUT_LOCATION(l) layout(location = l)
    #elif defined(BNB_VK_1)
        #define BNB_OUT(l) layout(location = l) out
        #define BNB_LAYOUT_LOCATION(l) layout(location = l)
out gl_PerVertex
{
    vec4 gl_Position;
    float gl_PointSize;
};
    #endif

    #ifdef BNB_VK_1
        #define gl_VertexID gl_VertexIndex
        #define gl_InstanceID gl_InstanceIndex
    #endif

#endif // BNB_VERTEX_SHADER

#ifndef BNB_MATRIX_OPERATIONS_GLSL
    #define BNB_MATRIX_OPERATIONS_GLSL

mat3 bnb_inverse_trs2d(mat3 m)
{
    vec2 s = 1. / vec2(dot(vec2(m[0].x, m[1].x), vec2(m[0].x, m[1].x)), dot(vec2(m[0].y, m[1].y), vec2(m[0].y, m[1].y)));
    mat2 r = transpose(mat2(m[0].xy * s, m[1].xy * s));
    vec2 t = -(vec2(m[0].z, m[1].z) * r);
    return mat3(vec3(r[0], t.x), vec3(r[1], t.y), vec3(0., 0., 1.));
}

float bnb_mat2_as_vec4_determinant(vec4 m)
{
    return m.x * m.w - m.y * m.z;
}

#endif

#ifndef BNB_DECODE_INT1010102_GLSL
    #define BNB_DECODE_INT1010102_GLSL

    #if defined(BNB_VK_1)
vec4 bnb_decode_int1010102(uint u)
{
    float ux = u & 1023u;
    float uy = (u >> 10u) & 1023u;
    float uz = (u >> 20u) & 1023u;
    float uw = u >> 30u;
    float x = float(ux <= 511u ? ux : ux - 1024u) / 511.;
    float y = float(uy <= 511u ? uy : uy - 1024u) / 511.;
    float z = float(uz <= 511u ? uz : uz - 1024u) / 511.;
    float w = float(uw <= 1u ? uw : uw - 4u);
    return vec4(x, y, z, w);
}
    #else
        #define bnb_decode_int1010102(v) v
    #endif

    /** decode_int1010102 is DEPRECATED */
    #define decode_int1010102(arg) bnb_decode_int1010102(arg)

#endif // BNB_DECODE_INT1010102_GLSL

layout(location = 0) in vec3 attrib_pos;
#if defined(BNB_VK_1)
layout(location = 1) in uint attrib_n;
layout(location = 2) in uint attrib_t;
#else
layout(location = 1) in vec4 attrib_n;
layout(location = 2) in vec4 attrib_t;
#endif
layout(location = 3) in vec2 attrib_uv;
layout(location = 4) in uvec4 attrib_bones;
layout(location = 5) in vec4 attrib_weights;

BNB_DECLARE_SAMPLER_2D(BNB_SAMPLER_bnb_BONES * 2, BNB_SAMPLER_bnb_BONES * 2 + 1, bnb_BONES);
BNB_DECLARE_SAMPLER_2D(BNB_SAMPLER_bnb_MORPH * 2, BNB_SAMPLER_bnb_MORPH * 2 + 1, bnb_MORPH);

BNB_OUT(0)
vec2 var_uv;
#ifdef BNB_SAMPLER_tex_normal
BNB_OUT(1)
vec3 var_t;
BNB_OUT(2)
vec3 var_b;
BNB_OUT(3)
vec3 var_n;
BNB_OUT(4)
vec3 var_v;
#else
BNB_OUT(1)
vec3 var_n;
BNB_OUT(2)
vec3 var_v;
#endif

#ifndef BNB_ANIM_TRANSFORM_GLSL
    #define BNB_ANIM_TRANSFORM_GLSL

    #ifndef BNB_GET_BONE_GLSL
        #define BNB_GET_BONE_GLSL

mat4 bnb_get_bone(uint bone_idx, int y)
{
    int b = int(bone_idx) * 3;
    mat4 m = mat4(
        texelFetch(BNB_SAMPLER_2D(bnb_BONES), ivec2(b, y), 0),
        texelFetch(BNB_SAMPLER_2D(bnb_BONES), ivec2(b + 1, y), 0),
        texelFetch(BNB_SAMPLER_2D(bnb_BONES), ivec2(b + 2, y), 0),
        vec4(0., 0., 0., 1.)
    );
    return m;
}

    #endif // BNB_GET_BONE_GLSL

    #ifndef BNB_GET_TRANSFORN_GLSL
        #define BNB_GET_TRANSFORN_GLSL

mat4 bnb_get_transform()
{
    int y = int(bnb_ANIMKEY);
    mat4 m = bnb_get_bone(attrib_bones[0], y);
        #ifndef BNB_1_BONE
    if (attrib_weights[1] > 0.) {
        m = m * attrib_weights[0] + bnb_get_bone(attrib_bones[1], y) * attrib_weights[1];

        if (attrib_weights[2] > 0.) {
            m += bnb_get_bone(attrib_bones[2], y) * attrib_weights[2];

            if (attrib_weights[3] > 0.) {
                m += bnb_get_bone(attrib_bones[3], y) * attrib_weights[3];
            }
        }
    }
        #endif // BNB_1_BONE
    return m;
}

    #endif // BNB_GET_TRANSFORN_GLSL

#endif // BNB_ANIM_TRANSFORM_GLSL

#define BNB_USE_AUTOMORPH
#ifndef BNB_MORPH_TRANSFORM_GLSL
    #define BNB_MORPH_TRANSFORM_GLSL

    #ifdef BNB_USE_AUTOMORPH
vec2 bnb_morph_coord(vec3 v)
{
    const float half_angle = radians(104.);
    const float y0 = -110.;
    const float y1 = 112.;
    float x = atan(v.x, v.z) / half_angle;
    float y = ((v.y - y0) / (y1 - y0)) * 2. - 1.;
    return vec2(x, y);
}

        #ifndef BNB_AUTOMORPH_BONE
vec3 bnb_auto_morph(vec3 v)
{
    vec2 morph_uv = bnb_morph_coord(v) * 0.5 + 0.5;
            #ifdef BNB_VK_1
    morph_uv.y = 1. - morph_uv.y;
            #endif
    vec3 translation = textureLod(BNB_SAMPLER_2D(bnb_MORPH), morph_uv, 0.).xyz;
    return v + translation;
}
        #else
vec3 bnb_auto_morph_bone(vec3 v, mat4 m)
{
    vec2 morph_uv = bnb_morph_coord(vec3(m[0][3], m[1][3], m[2][3])) * 0.5 + 0.5;
            #ifdef BNB_VK_1
    morph_uv.y = 1. - morph_uv.y;
            #endif
    vec3 translation = textureLod(BNB_SAMPLER_2D(bnb_MORPH), morph_uv, 0.).xyz;
    return v + translation;
}
        #endif // BNB_AUTOMORPH_BONE
    #endif     // BNB_USE_AUTOMORPH
#endif         // BNB_MORPH_TRANSFORM_GLSL

void main()
{
    mat4 m = bnb_get_transform();
    vec3 vpos = (vec4(attrib_pos, 1.) * m).xyz;

    vpos = bnb_auto_morph(vpos);

    gl_Position = bnb_MVP * vec4(vpos, 1.);

    var_uv = attrib_uv;

    mat3 mv0_3 = mat3(bnb_MV[0].xyz, bnb_MV[1].xyz, bnb_MV[2].xyz);
    mat3 m_3 = mat3(m[0].xyz, m[1].xyz, m[2].xyz);

    vec4 attrib_n1 = decode_int1010102(attrib_n);
    var_n = normalize(mv0_3 * (attrib_n1.xyz * m_3));

#ifdef BNB_SAMPLER_tex_normal
    vec4 attrib_t1 = decode_int1010102(attrib_t);
    var_t = normalize(mv0_3 * (attrib_t1.xyz * m_3));
    var_b = attrib_t1.w * cross(var_n, var_t);
#endif

    // On some Android devices mediump precision is only a minimum required by the spec (-2^14, +2^14) range
    // There will be not anough range to calculate normalize(-var_v) in fragment shader as var_v.z can be near -1000.0
    // and square of it is much bigger than 2^14.
    // We can't normalize it in vertex shader because this will produce wrong interpolated vectors.
    // Instead we just scale it by 0.001 bringing values closer to 1.0 scale.
    var_v = (bnb_MV * vec4(vpos, 1.)).xyz * 0.001;
}

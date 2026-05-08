#include <bnb/glsl.frag>

BNB_IN(0)
vec4 var_uv;

BNB_DECLARE_SAMPLER_2D(0, 1, glfx_BG_MASK);
BNB_DECLARE_SAMPLER_2D(2, 3, glfx_BACKGROUND);

void main()
{
    float mask = BNB_TEXTURE_2D(BNB_SAMPLER_2D(glfx_BG_MASK), var_uv.zw).x;
    bnb_FragColor = vec4(BNB_TEXTURE_2D(BNB_SAMPLER_2D(glfx_BACKGROUND), var_uv.xy).xyz * mask, mask);
}

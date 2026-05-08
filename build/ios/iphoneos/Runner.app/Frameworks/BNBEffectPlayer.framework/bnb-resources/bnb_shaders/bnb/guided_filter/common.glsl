#ifndef BNB_GUIDED_FILTER_COMMON_GLSL
#define BNB_GUIDED_FILTER_COMMON_GLSL

precision highp float;
precision highp int;

// For more info (base realisation, ...) see pr: https://bitbucket.org/BanubaLimited/banuba_sdk/pull-requests/6503/overview
// and pr: https://bitbucket.org/BanubaLimited/banuba_sdk/pull-requests/6705/overview

const int bnb_radius = 8;
const float bnb_eps = 0.2f;
const float bnb_cut = 0.67f;
const float bnb_cut_pow = 0.45f;

const float bnb_kernel_area = 17.f; // calcualted by 2 * bnb_radius + 1;

float bnb_smooth_binarize(float x, float threshold, float c)
{
    return pow(max(0.f, x - threshold), c);
}

float bnb_cut_and_rescale(float x, float cut, float p)
{
    float cutted = max(0.f, x - cut) / (1.f - cut);
    return pow(cutted, p);
}

#endif // BNB_GUIDED_FILTER_COMMON_GLSL

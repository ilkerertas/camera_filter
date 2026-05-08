#pragma once

#include <bnb/player_api/interfaces/render_target.hpp>

#ifdef __OBJC__
    #import <Foundation/Foundation.h>
    #import <MetalKit/MetalKit.h>
#endif

namespace bnb::player_api
{

    class BNB_EXPORT metal_render_target
        : public interfaces::render_target
    {
    public:
        static std::shared_ptr<metal_render_target> create();

#ifdef __OBJC__
        virtual CIImage* present_to_image() = 0;
        virtual void present_to_layer(CAMetalLayer* layer, const float* mat4, CGRect view_port) = 0;
        virtual void present_to_texture(id<MTLTexture> texture, const float* mat4, CGRect view_port) = 0;
        virtual id<MTLDevice> get_device() = 0;
        virtual id<MTLCommandQueue> get_command_queue() = 0;
#endif
    }; // class metal_render_target

} // namespace bnb::player_api

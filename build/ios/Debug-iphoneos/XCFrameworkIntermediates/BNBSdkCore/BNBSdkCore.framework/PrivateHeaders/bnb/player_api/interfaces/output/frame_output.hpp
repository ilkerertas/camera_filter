#pragma once

#include <bnb/player_api/interfaces/output.hpp>
#include <bnb/player_api/interfaces/output/orientable.hpp>
#include <bnb/types/full_image.hpp>

#include <functional>

namespace bnb::player_api
{

    class BNB_EXPORT frame_output
        : public interfaces::output,
          public orientable
    {
    public:
        using pixel_buffer_callback = std::function<void(const bnb::full_image_t& pb)>;

        /**
         * Process one frame and pause.
         */
        virtual void once() = 0;

        /**
         * Process frames as it arrives.
         */
        virtual void loop() = 0;
    }; // class metal_frame_output

} // namespace bnb::player_api

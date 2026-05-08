#pragma once

#include <bnb/player_api/interfaces/output/frame_output.hpp>

namespace bnb::player_api
{

    class BNB_EXPORT opengl_frame_output
        : public frame_output
    {
    public:
        static std::shared_ptr<opengl_frame_output> create(const pixel_buffer_callback& callback, pixel_buffer_format format, bool start_receiving_frames = true);

        virtual void set_yuv_format_params(bnb::color_std std, bnb::color_range rng) = 0;
    }; // class opengl_frame_output

} // namespace bnb::player_api

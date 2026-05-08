#pragma once

#include <bnb/player_api/interfaces/output/frame_output.hpp>

namespace bnb::player_api
{

    class BNB_EXPORT metal_frame_output
        : public frame_output
    {
    public:
        static std::shared_ptr<metal_frame_output> create(const pixel_buffer_callback& callback, pixel_buffer_format format, bool start_receiving_frames = true);
    }; // class metal_frame_output

} // namespace bnb::player_api

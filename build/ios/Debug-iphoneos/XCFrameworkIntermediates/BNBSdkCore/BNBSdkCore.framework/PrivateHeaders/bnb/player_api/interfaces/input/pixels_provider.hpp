#pragma once

#include <bnb/types/full_image.hpp>

namespace bnb::player_api
{

    class pixels_provider
    {
    public:
        virtual void push(const frame_data_sptr& fd) = 0;

        virtual void push(const full_image_t& image, uint64_t timestamp_us = 0) = 0;
    }; // class pixels_provider

} // namespace bnb::player_api

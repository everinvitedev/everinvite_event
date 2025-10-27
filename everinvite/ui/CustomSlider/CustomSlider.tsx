import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, IconButton, Slider, styled } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import { EffectCoverflow } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

export interface MediaItem {
    type: 'image' | 'video' | 'gif';
    url: string;
    alt?: string;
    thumbnail?: string;
    autoplay?: boolean;
    muted?: boolean;
    loop?: boolean;
}

interface CustomSliderProps {
    mediaItems: MediaItem[];
    height?: string | number;
    width?: string | number;
    autoplayVideos?: boolean;
    muteVideos?: boolean;
    loopMedia?: boolean;
}

const SliderWrapper = styled(Box)`
    width: 30%;
    margin: auto;
    .swiper {
        width: 100%;
        padding-top: 50px;
        padding-bottom: 50px;
    }

    .swiper-slide {
        background-position: center;
        background-size: cover;
        width: 400px;
        height: 500px;
    }

    .swiper-slide img {
        display: block;
        width: 100%;
    }
`;

const NavigationWrapper = styled(Box)`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    margin-top: 20px;
    padding: 0 50px;
`;

const NavigationArrow = styled(IconButton)`
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    color: white;
    background-color: #273544;
    border: 3px solid white;
    &:hover {
        background-color: white;
        color: #273544;
        border: 3px solid #273544;
    }
`;

const MediaContainer = styled(Box)<{ customHeight?: string | number }>(({ customHeight }) => ({
    width: '100%',
    height: customHeight || '400px',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    '& img, & video': {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    },
}));

const MediaContent: React.FC<{ item: MediaItem; height?: string | number }> = ({
    item,
    height
}) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.currentTime = 0;
        }
    }, []);

    switch (item.type) {
        case 'video':
            return (
                <video
                    ref={videoRef}
                    src={item.url}
                    poster={item.thumbnail}
                    autoPlay={item.autoplay}
                    muted={item.muted}
                    loop={item.loop}
                    playsInline
                    controls
                />
            );
        case 'image':
        case 'gif':
            return (
                <img
                    src={item.url}
                    alt={item.alt || 'Slider media'}
                    loading="lazy"
                />
            );
        default:
            return null;
    }
};

const CustomSlider: React.FC<CustomSliderProps> = ({
    mediaItems,
    height,
    width,
    autoplayVideos = true,
    muteVideos = true,
    loopMedia = true,
}) => {
    const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
    const [currentSlide, setCurrentSlide] = useState(0);

    const handleSliderChange = (_event: Event, newValue: number | number[]) => {
        if (swiperInstance && typeof newValue === 'number') {
            swiperInstance.slideTo(newValue);
        }
    };

    const handlePrevSlide = () => {
        if (swiperInstance) {
            swiperInstance.slidePrev();
        }
    };

    const handleNextSlide = () => {
        if (swiperInstance) {
            swiperInstance.slideNext();
        }
    };

    return (
        <SliderWrapper>
            <Box sx={{ position: 'relative' }}>
                <NavigationArrow
                    onClick={handlePrevSlide}
                    sx={{ left: 10 }}
                    size="large"
                >
                    <ArrowBackIcon />
                </NavigationArrow>

                <Swiper
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={'auto'}
                    coverflowEffect={{
                        rotate: 0,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    modules={[EffectCoverflow]}
                    className="mySwiper"
                    onSwiper={setSwiperInstance}
                    onSlideChange={(swiper) => setCurrentSlide(swiper.activeIndex)}
                >
                    {mediaItems.map((item, index) => (
                        <SwiperSlide key={index}>
                            <MediaContainer customHeight={height}>
                                <MediaContent
                                    item={{
                                        ...item,
                                        autoplay: item.type === 'video' ? autoplayVideos : undefined,
                                        muted: item.type === 'video' ? muteVideos : undefined,
                                        loop: loopMedia
                                    }}
                                    height={height}
                                />
                            </MediaContainer>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <NavigationArrow
                    onClick={handleNextSlide}
                    sx={{ right: 10 }}
                    size="large"
                >
                    <ArrowForwardIcon />
                </NavigationArrow>
            </Box>

            <NavigationWrapper>
                <Slider
                    value={currentSlide}
                    onChange={handleSliderChange}
                    min={0}
                    max={mediaItems.length - 1}
                    step={1}
                    marks
                    sx={{ width: '80%' }}
                />
            </NavigationWrapper>
        </SliderWrapper>
    );
};

export default CustomSlider;
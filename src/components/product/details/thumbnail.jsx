import PropTypes from 'prop-types';
import {Fragment, useState} from "react";
import Image from "@components/ui/image";
import Slider, {Slide} from "@components/ui/swiper";
import {ProductThumbGallery, ProductThumbNav} from "@components/product/details/details.style";

const ProductDetailsThumb = ({thumbnails, emoji, title}) => {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    const thumbGalleryConfig = {
        pagination: false,
        thumbs: {
            swiper: thumbsSwiper
        }
    }

    const thumbNavConfig = {
        freeMode: true,
        slidesPerView: 4,
        spaceBetween: 10,
        pagination: false,
        navigation: thumbnails?.length > 4,
        watchSlidesProgress: true,
        onSwiper: setThumbsSwiper,
        watchSlidesVisibility: true
    }

    return (
        <Fragment>
            <ProductThumbGallery>
                {thumbnails?.length ? (
                    <Slider settings={thumbGalleryConfig}>
                        {thumbnails?.map(image => (
                            <Slide key={image?.node?.id}>
                                <figure>
                                    <Image
                                        layout="fill"
                                        alt={title || "Product"}
                                        src={image?.node?.originalSrc}
                                    />
                                </figure>
                            </Slide>
                        ))}
                    </Slider>
                ) : (
                    <figure
                        role="img"
                        aria-label={title}
                        style={{
                            alignItems: "center",
                            backgroundColor: "#f5f5f3",
                            display: "flex",
                            fontSize: 96,
                            justifyContent: "center",
                        }}
                    >
                        {emoji}
                    </figure>
                )}
            </ProductThumbGallery>

            {thumbnails?.length > 1 && (
                <ProductThumbNav>
                    <Slider settings={{...thumbNavConfig}}>
                        {thumbnails?.map(image => (
                            <Slide key={image?.node?.id}>
                                <figure>
                                    <Image
                                        width={108}
                                        height={108}
                                        alt="furns"
                                        src={image?.node?.originalSrc}
                                    />
                                </figure>
                            </Slide>
                        ))}
                    </Slider>
                </ProductThumbNav>
            )}
        </Fragment>
    );
};

ProductDetailsThumb.propTypes = {
    thumbnails: PropTypes.array.isRequired,
    emoji: PropTypes.string,
    title: PropTypes.string,
};

export default ProductDetailsThumb;

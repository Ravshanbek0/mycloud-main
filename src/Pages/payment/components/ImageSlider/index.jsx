import Slider from "react-slick";

import { useMediaQuery } from "react-responsive";

import "./style.scss";
const ImageSlider = ()=>{
    const isMobile = useMediaQuery({ maxWidth: 991 }); 
  
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        autoplay: true,
        autoplaySpeed: 2000,
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
    };
    return     <div className="supportCenter__images">
        {isMobile ? (
            <Slider {...settings}>
                <img src="/Payment-images/crowbarcode-grey-01.svg" />
                <img src="/Payment-images/joomla-grey.svg" />
                <img src="/Payment-images/whmcs-grey.svg" />
                <img src="/Payment-images/wordpress-grey.svg" />
                <img src="/Payment-images/cpanel-grey.svg" />
            </Slider>
            ) : (
            <div className="imageRowStatic">
                <img src="/Payment-images/crowbarcode-grey-01.svg" />
                <img src="/Payment-images/joomla-grey.svg" />
                <img src="/Payment-images/whmcs-grey.svg" />
                <img src="/Payment-images/wordpress-grey.svg" />
                <img src="/Payment-images/cpanel-grey.svg" />
            </div>
         )}
    </div>
}

export default ImageSlider
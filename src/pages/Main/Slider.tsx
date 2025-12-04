import React from 'react';
import style from './Main.module.scss';
import { Slide } from '../../types';

interface SliderProps {
    slides: Slide[];
}

const Slider: React.FC<SliderProps> = ({ slides }) => {
    const [currentSlide, setCurrentSlide] = React.useState(0);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 8000);

        return () => clearInterval(interval);
    }, [slides.length]);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    return (
        <div className={style.sliderWrapper}>
            <div className={style.slider}>
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`${style.slide} ${index === currentSlide ? style.active : ''}`}
                    >
                        <img src={slide.imageURL} alt={slide.title || 'Slide'} />
                    </div>
                ))}
            </div>
            <div className={style.sliderControls}>
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`${style.sliderDot} ${index === currentSlide ? style.active : ''}`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Slider;

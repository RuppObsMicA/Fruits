import React from 'react';
import appStyle from '../../App.module.scss';
import style from './Main.module.scss';
import EmblaCarousel from '../../components/EmblaCarousel/EmblaCarousel';
import { ReviewSlide } from '../../types';

interface ReviewsProps {
    reviewsSlides: ReviewSlide[];
}

const Reviews: React.FC<ReviewsProps> = ({ reviewsSlides }) => {
    return (
        <div id={'reviews'} className={`${appStyle.sectionOuter} ${style.reviews}`}>
            <div className={`${appStyle.sectionInner}`}>
                <div className={style.heading}>
                    <span className={style.arrow}>←</span>
                    <h1>Отзывы</h1>
                    <span className={style.arrow}>→</span>
                </div>
                <EmblaCarousel slides={reviewsSlides} />
            </div>
        </div>
    );
};

export default Reviews;

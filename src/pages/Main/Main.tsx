import React from 'react';
import Slider from './Slider';
import Advantages from './Advantages';
import AboutUs from './AboutUs';
import SocialNetwork from './SocialNetwork';
import HowToOrder from './HowToOrder';
import Reviews from './Reviews';
import Categories from './Categories';
import { mockSlides, mockCategories, mockReviewsSlides } from '../../data/mockData';

const Main: React.FC = () => {
    return (
        <main>
            <Slider slides={mockSlides} />
            <Categories categories={mockCategories} />
            <AboutUs />
            <HowToOrder />
            <Reviews reviewsSlides={mockReviewsSlides} />
            <SocialNetwork />
            <Advantages />
        </main>
    );
};

export default Main;

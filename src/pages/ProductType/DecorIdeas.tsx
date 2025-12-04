import React from 'react';
import appStyle from '../../App.module.scss';
import style from '../Main/Main.module.scss';
import productStyle from './ProductType.module.scss';
import arrowBackward from '../../assets/images/Arrows/ArrowBackward.png';
import arrowForward from '../../assets/images/Arrows/ArrowForward.png';
import DecorIdeaCard from './DecorIdeaCard';
import { Decor } from '../../types';

interface DecorIdeasProps {
    decors: Decor[];
}

const DecorIdeas: React.FC<DecorIdeasProps> = ({ decors }) => {
    return (
        <div className={`${appStyle.sectionInner}`}>
            <div className={style.heading}>
                <img src={arrowBackward} alt="Arrow" />
                <h1>Идеи декора</h1>
                <img src={arrowForward} alt="Arrow" />
            </div>
            <div className={productStyle.decorIdeas}>
                {decors.map((decor) => (
                    <DecorIdeaCard key={decor.id} decor={decor} />
                ))}
            </div>
            <div className={productStyle.moreDecorIdeas}>
                <div>
                    <p>Ищи больше оригинальных идей в моем инстаграм</p>
                </div>
                <div>
                    <img src="/howToOrder/instagram.png" alt="instagram" />
                </div>
            </div>
        </div>
    );
};

export default DecorIdeas;

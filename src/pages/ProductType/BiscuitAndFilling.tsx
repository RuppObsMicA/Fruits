import React from 'react';
import appStyle from '../../App.module.scss';
import style from '../Main/Main.module.scss';
import productStyle from './ProductType.module.scss';
import arrowBackward from '../../assets/images/Arrows/ArrowBackward.png';
import arrowForward from '../../assets/images/Arrows/ArrowForward.png';
import BiscuitAndFillingCard from './BiscuitAndFillingCard';
import { Filling } from '../../types';

interface BiscuitAndFillingProps {
    fillings: Filling[];
}

const BiscuitAndFilling: React.FC<BiscuitAndFillingProps> = ({ fillings }) => {
    return (
        <div className={`${appStyle.sectionInner}`}>
            <div className={style.heading}>
                <img src={arrowBackward} alt="Arrow" />
                <h1>Бисквит и начинка</h1>
                <img src={arrowForward} alt="Arrow" />
            </div>
            <div className={productStyle.bisquitTypes}>
                {fillings.map((filling) => (
                    <BiscuitAndFillingCard key={filling.id} filling={filling} />
                ))}
            </div>
        </div>
    );
};

export default BiscuitAndFilling;

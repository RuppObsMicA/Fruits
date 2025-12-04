import React from 'react';
import productStyle from './ProductType.module.scss';
import { Filling } from '../../types';

interface BiscuitAndFillingCardProps {
    filling: Filling;
}

const BiscuitAndFillingCard: React.FC<BiscuitAndFillingCardProps> = ({ filling }) => {
    return (
        <div className={productStyle.flipCard}>
            <p>{filling.title}</p>
            <div className={productStyle.flipCardInner}>
                <div className={productStyle.flipCardFront}>
                    <img src={filling.imageURL} alt={filling.title} />
                </div>
                <div className={productStyle.flipCardBack}>
                    <h1>{filling.text}</h1>
                </div>
            </div>
        </div>
    );
};

export default BiscuitAndFillingCard;

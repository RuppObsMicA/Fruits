import React from 'react';
import productStyle from './ProductType.module.scss';
import { Decor } from '../../types';

interface DecorIdeaCardProps {
    decor: Decor;
}

const DecorIdeaCard: React.FC<DecorIdeaCardProps> = ({ decor }) => {
    return (
        <div className={productStyle.decorItem}>
            <img src={decor.imageURL} alt="Decor idea" />
        </div>
    );
};

export default DecorIdeaCard;

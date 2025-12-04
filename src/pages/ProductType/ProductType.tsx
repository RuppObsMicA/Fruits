import React from 'react';
import { useParams } from 'react-router-dom';
import { mockProductsDetails } from '../../data/mockData';
import Title from './Title';
import BiscuitAndFilling from './BiscuitAndFilling';
import DecorIdeas from './DecorIdeas';
import HowToOrder from '../Main/HowToOrder';
import Advantages from '../Main/Advantages';

const ProductType: React.FC = () => {
    const { type } = useParams<{ type: string }>();

    const product = type ? mockProductsDetails[type] : undefined;

    if (!product) {
        return <div>Продукт не найден</div>;
    }

    return (
        <div>
            <Title
                title={product.title}
                titleImage={product.mainImageURL}
                description={product.description}
            />
            <BiscuitAndFilling fillings={product.fillings} />
            <DecorIdeas decors={product.decors} />
            <HowToOrder />
            <Advantages />
        </div>
    );
};

export default ProductType;

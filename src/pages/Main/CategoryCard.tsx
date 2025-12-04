import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../../types';

interface CategoryCardProps {
    category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
    return (
        <Link to={`/product/${category.route}`}>
            <div>
                <img src={category.mainImageURL} alt={category.title} />
                <p>{category.title}</p>
            </div>
        </Link>
    );
};

export default CategoryCard;

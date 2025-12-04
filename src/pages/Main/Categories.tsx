import React from 'react';
import style from './Main.module.scss';
import appStyle from '../../App.module.scss';
import CategoryCard from './CategoryCard';
import { Category } from '../../types';

interface CategoriesProps {
    categories: Category[];
}

const Categories: React.FC<CategoriesProps> = ({ categories }) => {
    return (
        <div id={'production'} className={`${appStyle.sectionOuter} ${style.catalog}`}>
            <div className={appStyle.sectionInner}>
                <div className={style.heading}>
                    <span className={style.arrow}>←</span>
                    <h1>Каталог</h1>
                    <span className={style.arrow}>→</span>
                </div>
                <div className={style.productTypes}>
                    {categories.map((item) => (
                        <CategoryCard key={item.id} category={item} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Categories;

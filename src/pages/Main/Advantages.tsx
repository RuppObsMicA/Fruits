import React from 'react';
import appStyle from '../../App.module.scss';
import style from './Main.module.scss';

const Advantages: React.FC = () => {
    return (
        <div id={'advantages'} className={`${appStyle.sectionOuter} ${style.advantagesSection}`}>
            <div className={`${appStyle.sectionInner} ${style.advantagesSectionWrapper}`}>
                <div className={style.advantagesItem}>
                    <div className={style.advantagesItemImageWrapper}>
                        <img src="/socialNetwork/uniqueDesign.png" alt="Дизайн" />
                    </div>
                    <div className={style.advantagesItemText}>Индивидуальный дизайн</div>
                </div>
            </div>
        </div>
    );
};

export default Advantages;

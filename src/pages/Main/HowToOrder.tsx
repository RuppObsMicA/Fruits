import React from 'react';
import appStyle from '../../App.module.scss';
import style from './Main.module.scss';

const HowToOrder: React.FC = () => {
    return (
        <div id={'howToOrder'} className={`${appStyle.sectionOuter} ${style.howToOrder}`}>
            <div className={`${appStyle.sectionInner}`}>
                <div className={style.heading}>
                    <span className={style.arrow}>←</span>
                    <h1>Как заказать</h1>
                    <span className={style.arrow}>→</span>
                </div>
                <div className={style.orderItemWrapper}>
                    <div className={style.orderItem}>
                        <img src="/howToOrder/bisquit.png" alt="Выбрать вкус" />
                        <p>Выбери бисквит и начинку</p>
                    </div>
                    <div className={style.orderItem}>
                        <img src="/howToOrder/design.png" alt="Выбрать декор" />
                        <p>Определись с декором</p>
                    </div>
                    <div className={style.orderItem}>
                        <img src="/howToOrder/instagram.png" alt="Написать" />
                        <p>Напиши мне в директ</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowToOrder;

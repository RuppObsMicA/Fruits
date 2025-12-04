import React from 'react';
import appStyle from '../../App.module.scss';
import style from './Main.module.scss';

const SocialNetwork: React.FC = () => {
    return (
        <div id={'social_networks'} className={`${appStyle.sectionOuter} ${style.socialNetworks}`}>
            <div className={`${appStyle.sectionInner} ${style.socialNetworksWrapper}`}>
                <p>
                    Подписывайтесь на нас в социальных сетях чтобы всегда быть в курсе новинок,
                    акций и розыгрышей
                </p>
                <div className={style.socialNetworksItemsWrapper}>
                    <div className={style.socialNetworksItem}>
                        <img src="/socialNetwork/instagramLogo.png" alt="Instagram" />
                    </div>
                    <div className={style.socialNetworksItem}>
                        <img src="/socialNetwork/tiktok.png" alt="TikTok" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SocialNetwork;

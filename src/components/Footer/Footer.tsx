import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import style from './Footer.module.scss';
import appStyle from '../../App.module.scss';
import { scrollToTarget } from '../../utils/scrollUtils';

const Footer: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleNavClick = (targetId: string) => {
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                scrollToTarget(targetId);
            }, 100);
        } else {
            scrollToTarget(targetId);
        }
    };
    return (
        <footer className={`${appStyle.sectionOuter} ${style.footer}`}>
            <div className={`${appStyle.sectionInner} ${style.footerWrapper}`}>
                <div className={style.logoWrapper} onClick={() => navigate('/')}>
                    <img src="/logo.png" alt="MARINA CUPCAKE" />
                </div>
                <nav className={style.navigation}>
                    <div>
                        <a onClick={() => handleNavClick('production')}>
                            Каталог
                        </a>
                    </div>
                    <div>
                        <a onClick={() => handleNavClick('about')}>
                            О нас
                        </a>
                    </div>
                    <div>
                        <a onClick={() => handleNavClick('contacts')}>
                            Контакты
                        </a>
                    </div>
                </nav>
                <div id={'contacts'} className={style.contactsWrapper}>
                    <div>Минск</div>
                    <div>marina_anufrieva_96@mail.ru</div>
                    <div>+375(29) 812-97-49</div>
                </div>
                <div className={style.socialNetworksWrapper}>
                    <div>
                        <img src="/socialNetwork/instagramLogo.png" alt="Instagram" />
                    </div>
                    <div>
                        <img src="/socialNetwork/tiktok.png" alt="TikTok" />
                    </div>
                </div>
            </div>
            <div className={style.copyright}>Copyright</div>
        </footer>
    );
};

export default Footer;

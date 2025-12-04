import React, { useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import style from './Header.module.scss';
import appStyle from '../../App.module.scss';
import { scrollToTarget } from '../../utils/scrollUtils';

const Header: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const nav = useRef<HTMLElement>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(prevState => !prevState);
        nav.current?.classList.toggle(style.active);
    };

    const handleNavClick = (targetId: string) => {
        if (location.pathname !== '/') {
            // Если не на главной странице, сначала переходим на главную
            navigate('/');
            // Ждем немного, чтобы страница загрузилась, затем скроллим
            setTimeout(() => {
                scrollToTarget(targetId);
            }, 100);
        } else {
            // Если уже на главной, просто скроллим
            scrollToTarget(targetId);
        }

        if (isMenuOpen && nav.current) {
            nav.current.classList.remove(style.active);
            setIsMenuOpen(false);
        }
    };

    return (
        <header>
            <div className={appStyle.sectionInner}>
                <div className={style.navbar}>
                    <div className={style.logoWrapper}>
                        <div onClick={() => navigate('/')}>
                            <img src="/logo.png" alt="MARINA CUPCAKE" />
                        </div>
                    </div>
                    <div className={style.toggleNavBtn} onClick={toggleMenu}>
                        <span>☰</span>
                    </div>
                    <nav ref={nav}>
                        <a onClick={() => handleNavClick('production')}>
                            Каталог
                        </a>
                        <a onClick={() => handleNavClick('about')}>
                            О нас
                        </a>
                        <a onClick={() => handleNavClick('howToOrder')}>
                            Как заказать
                        </a>
                        <a onClick={() => handleNavClick('contacts')}>
                            Контакты
                        </a>
                        <a onClick={() => handleNavClick('reviews')}>
                            Отзывы
                        </a>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;

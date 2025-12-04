import React, { useEffect, useState } from 'react';
import appStyle from '../../App.module.scss';
import style from './Main.module.scss';

const AboutUs: React.FC = () => {
    const [dimensions, setDimensions] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    const handleResize = () => {
        setDimensions({
            width: window.innerWidth,
            height: window.innerHeight,
        });
    };

    useEffect(() => {
        window.addEventListener('resize', handleResize, false);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div id={'about'} className={`${appStyle.sectionOuter} ${style.aboutSection}`}>
            <div className={`${appStyle.sectionInner}`}>
                <div className={style.heading}>
                    <span className={style.arrow}>←</span>
                    <h1>О Нас</h1>
                    <span className={style.arrow}>→</span>
                </div>
                <div className={style.aboutSectionWrapper}>
                    <div className={style.aboutSectionImageWrapper}>
                        <img src="/3481af3e44269a6c702729c5e54f5bab.jpg" alt="Наше фото" />
                    </div>
                    <div className={style.aboutSectionDescription}>
                        <h2>MARINA CUPCAKE</h2>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras arcu quam,
                            tristique non commodo vitae, dignissim eu dolor.
                        </p>
                        {dimensions.width > 768 && (
                            <div className={style.aboutSectionDescriptionLogo}>
                                <div className={style.logo}>MARINA CUPCAKE</div>
                            </div>
                        )}
                    </div>
                    {dimensions.width < 768 && (
                        <div className={style.aboutSectionDescriptionLogo}>
                            <div className={style.logo}>MARINA CUPCAKE</div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AboutUs;

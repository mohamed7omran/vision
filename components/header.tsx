import React from 'react';
import styles from '../app/page.module.css';
import Link from 'next/link';

const Header = () => {
    return (
        <div className={styles.header}>
            <div className={styles.navbar}>
                <Link href="/">Home</Link>
                <Link href="#about">About</Link>
                <Link href="#contact">Contact</Link>
            </div>
            <div>
                <h1 className={styles.page_title}>
                    VISION
                </h1 >
            </div>
        </div>

    );
}

export default Header;

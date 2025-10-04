import React from 'react';
import styles from '../app/page.module.css';
import Image from 'next/image'
import Link from 'next/link';
const CardContainer = () => {
    return (
        <div>
            <div className={styles.cardContainer}>
                {/* Card 1: Incubator Handling */}
                <div className={styles.card}>
                    <Link className={styles.link} href="/incubator-handling">
                        <Image
                            src="/incubator.jpeg"
                            alt="incubators"
                            width={300} height={300} />
                        <h2>Incubator Handling</h2>
                        <p>Manage and monitor incubators efficiently.</p>
                    </Link>
                </div>

                {/* Card 2: Automatic Colony Counter */}
                <div className={styles.card}>
                    <Link href="#">
                        <Image
                            src="/petri-dish.png"
                            alt="incubators"
                            width={300} height={300} />
                        <h2>Automatic Colony Counter</h2>
                        <p>Automate colony counting for accurate results.</p>
                    </Link>
                </div>

                {/* Card 3: Trend Analysis */}
                <div className={styles.card}>
                    <Link href="#">
                        <Image
                            src="/trend-analysis.webp"
                            alt="incubators"
                            width={300} height={300} /><h2>Trend Analysis</h2>
                        <p>Analyze trends in microbiological data.</p>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default CardContainer;

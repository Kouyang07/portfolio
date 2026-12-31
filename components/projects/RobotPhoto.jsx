'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { FiMaximize2, FiX } from 'react-icons/fi';
import styles from './FrcCase.module.css';

export default function RobotPhoto({ image, alt, year, name }) {
    const dialog = useRef(null);
    const label = `${name} (${year})`;

    return (
        <>
            <button className={styles.photo} onClick={() => dialog.current.showModal()}
                aria-label={`Enlarge photo of ${label}`} aria-haspopup="dialog">
                <Image src={image} alt={alt} fill loading={year === 2026 ? 'eager' : 'lazy'}
                    sizes="(max-width: 719px) 88vw, (max-width: 1430px) 43vw, 600px" />
                <FiMaximize2 aria-hidden />
            </button>
            <dialog ref={dialog} className={styles.zoom} aria-label={label}
                onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
                <Image src={image} alt={alt} fill unoptimized />
                <button aria-label="Close photo" onClick={() => dialog.current.close()}><FiX /></button>
            </dialog>
        </>
    );
}

import { useState } from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';

import s from './qrCodeScanner.module.css';

import { SCAN_DATA } from '../../constants';

export const QrCodeScanner = () => {
    const [scanned, setScanned] = useState(null);


    const scanHandler = (result) => {
        if (!result) return;

        const prevData = JSON.parse(localStorage.getItem(SCAN_DATA) || '[]');
        
        setScanned(result.text);
        
        localStorage.setItem(
            SCAN_DATA,
            JSON.stringify([...prevData, result.text])
        );
    }

    return (
        <div className={s.container}>
            <Scanner
                onScan={scanHandler}
                components={{
                    audio: false,
                    finder: false,
                }}
                styles={{
                    container: { width: 350, height: 350 }
                }}
            />
            <p className={s.result}>{scanned}</p>
    </div>
    );
}
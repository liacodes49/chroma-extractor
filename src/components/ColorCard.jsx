import { useState } from 'react';

import {
    getColorName,
    getReadableTextColor,
} from '../utils/colorUtils';

function ColorCard({ color, index }) {
    const [copiedValue, setCopiedValue] = useState('');

    const rgbText = `rgb(${color.rgb.join(', ')})`;
    const colorName = getColorName(...color.rgb);
    const textColor = getReadableTextColor(color.hex);

    const copyToClipboard = async (value) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedValue(value);

            window.setTimeout(() => {
                setCopiedValue('');
            }, 1200);
        } catch (error) {
            console.error('Clipboard error:', error);
        }
    };

    return (
        <article className="color-card">
            <div
                className="color-preview"
                style={{
                    backgroundColor: color.hex,
                    color: textColor,
                }}
            >
                <span className="color-number">{index + 1}</span>

                <div className="preview-name">
                    <small>Approximate name</small>
                    <strong>{colorName}</strong>
                </div>
            </div>

            <div className="color-information">
                <button
                    className="color-value-button"
                    type="button"
                    title={`Copy ${color.hex}`}
                    onClick={() => copyToClipboard(color.hex)}
                >
                    <span>HEX</span>
                    <strong>
                        {copiedValue === color.hex ? 'Copied!' : color.hex}
                    </strong>
                </button>

                <button
                    className="color-value-button"
                    type="button"
                    title={`Copy ${rgbText}`}
                    onClick={() => copyToClipboard(rgbText)}
                >
                    <span>RGB</span>
                    <strong>
                        {copiedValue === rgbText ? 'Copied!' : rgbText}
                    </strong>
                </button>
            </div>
        </article>
    );
}

export default ColorCard;
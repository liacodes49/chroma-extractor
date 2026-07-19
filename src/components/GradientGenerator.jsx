import { useMemo, useState } from 'react';

function GradientGenerator({ palette }) {
    const [firstColorIndex, setFirstColorIndex] = useState(0);
    const [secondColorIndex, setSecondColorIndex] = useState(
        Math.min(1, palette.length - 1),
    );
    const [angle, setAngle] = useState(135);
    const [copied, setCopied] = useState(false);

    const firstColor = palette[firstColorIndex]?.hex ?? '#000000';
    const secondColor = palette[secondColorIndex]?.hex ?? '#FFFFFF';

    const gradientValue = useMemo(() => {
        return `linear-gradient(${angle}deg, ${firstColor}, ${secondColor})`;
    }, [angle, firstColor, secondColor]);

    const gradientCss = `background: ${gradientValue};`;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(gradientCss);
            setCopied(true);

            window.setTimeout(() => {
                setCopied(false);
            }, 1200);
        } catch (error) {
            console.error('Clipboard error:', error);
        }
    };

    return (
        <section className="gradient-panel">
            <div className="panel-heading">
                <div>
                    <p className="eyebrow">GRADIENT GENERATOR</p>
                    <h2>Blend your palette</h2>
                </div>

                <button
                    className="secondary-button"
                    type="button"
                    onClick={handleCopy}
                >
                    {copied ? 'Copied!' : 'Copy gradient CSS'}
                </button>
            </div>

            <div
                className="gradient-preview"
                style={{ background: gradientValue }}
            />

            <div className="gradient-controls">
                <label className="select-field">
                    <span>First color</span>

                    <select
                        value={firstColorIndex}
                        onChange={(event) =>
                            setFirstColorIndex(Number(event.target.value))
                        }
                    >
                        {palette.map((color, index) => (
                            <option key={color.id} value={index}>
                                {color.hex}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="select-field">
                    <span>Second color</span>

                    <select
                        value={secondColorIndex}
                        onChange={(event) =>
                            setSecondColorIndex(Number(event.target.value))
                        }
                    >
                        {palette.map((color, index) => (
                            <option key={color.id} value={index}>
                                {color.hex}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="range-field">
                    <span>
                        Angle
                        <strong>{angle}°</strong>
                    </span>

                    <input
                        type="range"
                        min="0"
                        max="360"
                        step="15"
                        value={angle}
                        onChange={(event) => setAngle(Number(event.target.value))}
                    />
                </label>
            </div>

            <pre className="code-block">
                <code>{gradientCss}</code>
            </pre>
        </section>
    );
}

export default GradientGenerator;
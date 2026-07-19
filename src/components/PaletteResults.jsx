import { useMemo, useState } from 'react';

import ColorCard from './ColorCard';
import GradientGenerator from './GradientGenerator';

import {
    createCssVariables,
    createJsonPalette,
    createTextPalette,
    downloadPalettePng,
    downloadTextFile,
    getPaletteTitle,
    sanitizeFileName,
} from '../utils/colorUtils';

function PaletteResults({ palette, imageName }) {
    const [copiedType, setCopiedType] = useState('');

    const paletteTitle = useMemo(() => {
        return imageName.replace(/\.[^/.]+$/, '') || 'Extracted Palette';
    }, [imageName]);

    const cssVariables = useMemo(() => {
        return createCssVariables(palette);
    }, [palette]);

    const jsonPalette = useMemo(() => {
        return createJsonPalette(palette, paletteTitle);
    }, [palette, paletteTitle]);

    const textPalette = useMemo(() => {
        return createTextPalette(palette);
    }, [palette]);

    const baseFileName = useMemo(() => {
        const nameWithoutExtension =
            imageName.replace(/\.[^/.]+$/, '') || 'chroma-palette';

        return sanitizeFileName(nameWithoutExtension);
    }, [imageName]);

    const copyContent = async (type, content) => {
        try {
            await navigator.clipboard.writeText(content);
            setCopiedType(type);

            window.setTimeout(() => {
                setCopiedType('');
            }, 1200);
        } catch (error) {
            console.error('Clipboard error:', error);
        }
    };

    const handleDownloadPng = () => {
        downloadPalettePng({
            palette,
            paletteTitle,
            fileName: `${baseFileName}-palette.png`,
        });
    };

    return (
        <section className="results-section">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">YOUR PALETTE</p>
                    <h2>{paletteTitle}</h2>
                </div>

                <div className="heading-actions">
                    <button
                        className="secondary-button"
                        type="button"
                        onClick={() => copyContent('palette', textPalette)}
                    >
                        {copiedType === 'palette'
                            ? 'Palette copied!'
                            : 'Copy palette'}
                    </button>

                    <button
                        className="primary-button"
                        type="button"
                        onClick={handleDownloadPng}
                    >
                        Download PNG
                    </button>
                </div>
            </div>

            <p className="result-description">
                {palette.length} dominant colors extracted from your image.
            </p>

            <div className="palette-strip">
                {palette.map((color) => (
                    <div
                        key={`strip-${color.id}`}
                        className="palette-strip-color"
                        style={{ backgroundColor: color.hex }}
                        title={color.hex}
                    />
                ))}
            </div>

            <div className="palette-grid">
                {palette.map((color, index) => (
                    <ColorCard
                        key={color.id}
                        color={color}
                        index={index}
                    />
                ))}
            </div>

            <GradientGenerator palette={palette} />

            <section className="export-panel">
                <div className="panel-heading">
                    <div>
                        <p className="eyebrow">DEVELOPER OUTPUT</p>
                        <h2>CSS variables</h2>
                    </div>

                    <button
                        className="secondary-button"
                        type="button"
                        onClick={() => copyContent('css', cssVariables)}
                    >
                        {copiedType === 'css' ? 'Copied!' : 'Copy CSS'}
                    </button>
                </div>

                <pre className="code-block">
                    <code>{cssVariables}</code>
                </pre>

                <div className="download-section">
                    <div>
                        <h3>Export palette</h3>
                        <p>
                            Download the extracted colors in the format that suits your
                            project.
                        </p>
                    </div>

                    <div className="download-actions">
                        <button
                            className="download-button"
                            type="button"
                            onClick={() =>
                                downloadTextFile(
                                    `${baseFileName}-palette.css`,
                                    cssVariables,
                                    'text/css',
                                )
                            }
                        >
                            <strong>CSS</strong>
                            <span>Variables</span>
                        </button>

                        <button
                            className="download-button"
                            type="button"
                            onClick={() =>
                                downloadTextFile(
                                    `${baseFileName}-palette.json`,
                                    jsonPalette,
                                    'application/json',
                                )
                            }
                        >
                            <strong>JSON</strong>
                            <span>Structured data</span>
                        </button>

                        <button
                            className="download-button"
                            type="button"
                            onClick={() =>
                                downloadTextFile(
                                    `${baseFileName}-palette.txt`,
                                    textPalette,
                                    'text/plain',
                                )
                            }
                        >
                            <strong>TXT</strong>
                            <span>HEX list</span>
                        </button>
                    </div>
                </div>
            </section>
        </section>
    );
}

export default PaletteResults;
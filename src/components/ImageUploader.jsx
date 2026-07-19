import { useRef, useState } from 'react';

const COLOR_COUNT_OPTIONS = [3, 5, 6, 8];

function ImageUploader({
    imageUrl,
    imageName,
    colorCount,
    isExtracting,
    onImageSelect,
    onColorCountChange,
    onExtract,
    onReset,
}) {
    const fileInputRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    const openFilePicker = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];

        if (file) {
            onImageSelect(file);
        }

        event.target.value = '';
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);

        const file = event.dataTransfer.files?.[0];

        if (file) {
            onImageSelect(file);
        }
    };

    const handleDragOver = (event) => {
        event.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (event) => {
        event.preventDefault();
        setIsDragging(false);
    };

    return (
        <section className="upload-card">
            <input
                ref={fileInputRef}
                className="hidden-input"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
            />

            {!imageUrl ? (
                <button
                    className={`drop-zone ${isDragging ? 'drop-zone-active' : ''}`}
                    type="button"
                    onClick={openFilePicker}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                >
                    <span className="upload-icon">+</span>
                    <strong>Upload an image</strong>
                    <span>Drag and drop or click to browse</span>
                    <small>PNG, JPG or WEBP up to 10 MB</small>
                </button>
            ) : (
                <div className="image-preview-wrapper">
                    <img
                        className="image-preview"
                        src={imageUrl}
                        alt="Selected preview"
                    />

                    <div className="image-details">
                        <div>
                            <p className="image-label">Selected image</p>
                            <p className="image-name">{imageName}</p>
                        </div>

                        <button
                            className="text-button"
                            type="button"
                            onClick={openFilePicker}
                        >
                            Change
                        </button>
                    </div>
                </div>
            )}

            <div className="upload-controls">
                <div className="color-count-control">
                    <span className="control-label">Number of colors</span>

                    <div className="segmented-control">
                        {COLOR_COUNT_OPTIONS.map((option) => (
                            <button
                                key={option}
                                className={
                                    colorCount === option
                                        ? 'segment-button segment-button-active'
                                        : 'segment-button'
                                }
                                type="button"
                                disabled={isExtracting}
                                onClick={() => onColorCountChange(option)}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="action-row">
                    <button
                        className="primary-button"
                        type="button"
                        disabled={!imageUrl || isExtracting}
                        onClick={onExtract}
                    >
                        {isExtracting ? 'Extracting...' : 'Extract palette'}
                    </button>

                    {imageUrl && (
                        <button
                            className="secondary-button"
                            type="button"
                            disabled={isExtracting}
                            onClick={onReset}
                        >
                            Reset
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}

export default ImageUploader;
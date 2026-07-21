import { useEffect, useState } from 'react';
import { getPaletteSync } from 'colorthief';

import ImageUploader from './components/ImageUploader';
import PaletteResults from './components/PaletteResults';
import Footer from './components/Footer';

import './App.css';

const DEFAULT_COLOR_COUNT = 6;

function App() {
  const [imageUrl, setImageUrl] = useState('');
  const [imageName, setImageName] = useState('');
  const [palette, setPalette] = useState([]);
  const [colorCount, setColorCount] = useState(DEFAULT_COLOR_COUNT);
  const [isExtracting, setIsExtracting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [imageUrl]);

  const handleImageSelect = (file) => {
    setError('');
    setPalette([]);

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('Please select an image smaller than 10 MB.');
      return;
    }

    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
    }

    const newImageUrl = URL.createObjectURL(file);

    setImageUrl(newImageUrl);
    setImageName(file.name);
  };

  const handleColorCountChange = (nextCount) => {
    setColorCount(nextCount);
    setPalette([]);
  };

  const extractPalette = () => {
    if (!imageUrl) {
      setError('Upload an image first.');
      return;
    }

    setError('');
    setIsExtracting(true);

    const image = new Image();

    image.onload = () => {
      try {
        const extractedColors = getPaletteSync(image, {
          colorCount,
          quality: 10,
        });

        if (!extractedColors || extractedColors.length === 0) {
          throw new Error('No colors could be extracted.');
        }

        const formattedPalette = extractedColors.map((color, index) => {
          const rgbObject = color.rgb();
          const hex = color.hex().toUpperCase();

          return {
            id: `${hex}-${index}`,
            hex,
            rgb: [rgbObject.r, rgbObject.g, rgbObject.b],
          };
        });

        setPalette(formattedPalette);
      } catch (extractError) {
        console.error('Palette extraction error:', extractError);
        setError('Could not extract colors from this image.');
      } finally {
        setIsExtracting(false);
      }
    };

    image.onerror = () => {
      setError('Could not load the selected image.');
      setIsExtracting(false);
    };

    image.src = imageUrl;
  };

  const resetApp = () => {
    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
    }

    setImageUrl('');
    setImageName('');
    setPalette([]);
    setColorCount(DEFAULT_COLOR_COUNT);
    setError('');
  };

  return (
    <div className="app-layout">
      <main className="app-shell">
        <section className="hero">
          <p className="eyebrow">CHROMA EXTRACTOR</p>

          <h1>Turn any image into a usable color palette.</h1>

          <p className="hero-description">
            Extract dominant colors, copy their values, generate gradients and
            export your palette for design or development.
          </p>

          <div className="privacy-note">
            <span className="privacy-dot" />
            Images are processed locally and never leave your browser.
          </div>
        </section>

        <section className="workspace">
          <ImageUploader
            imageUrl={imageUrl}
            imageName={imageName}
            colorCount={colorCount}
            isExtracting={isExtracting}
            onImageSelect={handleImageSelect}
            onColorCountChange={handleColorCountChange}
            onExtract={extractPalette}
            onReset={resetApp}
          />

          {error && <p className="error-message">{error}</p>}

          {palette.length > 0 && (
            <PaletteResults palette={palette} imageName={imageName} />
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
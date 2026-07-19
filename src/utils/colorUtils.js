const COLOR_REFERENCES = [
    { name: 'Black', rgb: [0, 0, 0] },
    { name: 'Charcoal', rgb: [54, 69, 79] },
    { name: 'Slate Gray', rgb: [112, 128, 144] },
    { name: 'Silver', rgb: [192, 192, 192] },
    { name: 'White Smoke', rgb: [245, 245, 245] },
    { name: 'White', rgb: [255, 255, 255] },

    { name: 'Crimson', rgb: [220, 20, 60] },
    { name: 'Cherry Red', rgb: [194, 30, 86] },
    { name: 'Brick Red', rgb: [178, 34, 34] },
    { name: 'Coral', rgb: [255, 127, 80] },
    { name: 'Salmon', rgb: [250, 128, 114] },
    { name: 'Terracotta', rgb: [204, 78, 92] },

    { name: 'Burnt Orange', rgb: [204, 85, 0] },
    { name: 'Tangerine', rgb: [242, 133, 0] },
    { name: 'Peach', rgb: [255, 203, 164] },
    { name: 'Apricot', rgb: [251, 206, 177] },

    { name: 'Golden Yellow', rgb: [255, 193, 7] },
    { name: 'Mustard', rgb: [225, 173, 1] },
    { name: 'Lemon Yellow', rgb: [255, 247, 0] },
    { name: 'Cream', rgb: [255, 253, 208] },

    { name: 'Forest Green', rgb: [34, 139, 34] },
    { name: 'Olive Green', rgb: [128, 128, 0] },
    { name: 'Sage Green', rgb: [188, 184, 138] },
    { name: 'Mint Green', rgb: [152, 255, 152] },
    { name: 'Emerald', rgb: [80, 200, 120] },
    { name: 'Teal', rgb: [0, 128, 128] },

    { name: 'Navy Blue', rgb: [0, 0, 128] },
    { name: 'Royal Blue', rgb: [65, 105, 225] },
    { name: 'Cobalt Blue', rgb: [0, 71, 171] },
    { name: 'Sky Blue', rgb: [135, 206, 235] },
    { name: 'Powder Blue', rgb: [176, 224, 230] },
    { name: 'Ocean Blue', rgb: [0, 119, 190] },

    { name: 'Indigo', rgb: [75, 0, 130] },
    { name: 'Violet', rgb: [138, 43, 226] },
    { name: 'Lavender', rgb: [230, 230, 250] },
    { name: 'Plum', rgb: [142, 69, 133] },

    { name: 'Hot Pink', rgb: [255, 105, 180] },
    { name: 'Rose Pink', rgb: [255, 102, 204] },
    { name: 'Dusty Rose', rgb: [201, 160, 170] },
    { name: 'Blush Pink', rgb: [222, 93, 131] },

    { name: 'Chocolate Brown', rgb: [123, 63, 0] },
    { name: 'Coffee Brown', rgb: [111, 78, 55] },
    { name: 'Caramel', rgb: [193, 154, 107] },
    { name: 'Beige', rgb: [245, 245, 220] },
    { name: 'Sand', rgb: [194, 178, 128] },
];

export function componentToHex(value) {
    return Math.round(value)
        .toString(16)
        .padStart(2, '0')
        .toUpperCase();
}

export function rgbToHex(red, green, blue) {
    return `#${componentToHex(red)}${componentToHex(
        green,
    )}${componentToHex(blue)}`;
}

export function hexToRgb(hexColor) {
    const sanitizedHex = hexColor.replace('#', '');

    return [
        Number.parseInt(sanitizedHex.slice(0, 2), 16),
        Number.parseInt(sanitizedHex.slice(2, 4), 16),
        Number.parseInt(sanitizedHex.slice(4, 6), 16),
    ];
}

export function rgbToHsl(red, green, blue) {
    const normalizedRed = red / 255;
    const normalizedGreen = green / 255;
    const normalizedBlue = blue / 255;

    const max = Math.max(
        normalizedRed,
        normalizedGreen,
        normalizedBlue,
    );

    const min = Math.min(
        normalizedRed,
        normalizedGreen,
        normalizedBlue,
    );

    let hue = 0;
    let saturation = 0;

    const lightness = (max + min) / 2;
    const difference = max - min;

    if (difference !== 0) {
        saturation =
            lightness > 0.5
                ? difference / (2 - max - min)
                : difference / (max + min);

        switch (max) {
            case normalizedRed:
                hue =
                    (normalizedGreen - normalizedBlue) / difference +
                    (normalizedGreen < normalizedBlue ? 6 : 0);
                break;

            case normalizedGreen:
                hue =
                    (normalizedBlue - normalizedRed) / difference + 2;
                break;

            default:
                hue =
                    (normalizedRed - normalizedGreen) / difference + 4;
        }

        hue /= 6;
    }

    return {
        h: Math.round(hue * 360),
        s: Math.round(saturation * 100),
        l: Math.round(lightness * 100),
    };
}

export function getReadableTextColor(hexColor) {
    const [red, green, blue] = hexToRgb(hexColor);

    const luminance =
        (0.299 * red + 0.587 * green + 0.114 * blue) / 255;

    return luminance > 0.57 ? '#18181B' : '#FFFFFF';
}

function getColorDistance(firstRgb, secondRgb) {
    const redDifference = firstRgb[0] - secondRgb[0];
    const greenDifference = firstRgb[1] - secondRgb[1];
    const blueDifference = firstRgb[2] - secondRgb[2];

    return Math.sqrt(
        redDifference ** 2 +
        greenDifference ** 2 +
        blueDifference ** 2,
    );
}

export function getColorName(red, green, blue) {
    const hsl = rgbToHsl(red, green, blue);

    if (hsl.l <= 7) {
        return 'Near Black';
    }

    if (hsl.l >= 96) {
        return 'Near White';
    }

    if (hsl.s <= 7) {
        if (hsl.l < 25) return 'Dark Gray';
        if (hsl.l < 50) return 'Charcoal Gray';
        if (hsl.l < 75) return 'Medium Gray';
        return 'Soft Gray';
    }

    let nearestColor = COLOR_REFERENCES[0];
    let nearestDistance = Number.POSITIVE_INFINITY;

    COLOR_REFERENCES.forEach((reference) => {
        const distance = getColorDistance(
            [red, green, blue],
            reference.rgb,
        );

        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestColor = reference;
        }
    });

    const tone =
        hsl.l < 25
            ? 'Deep'
            : hsl.l > 82
                ? 'Pale'
                : hsl.s < 25
                    ? 'Muted'
                    : '';

    if (
        tone &&
        !nearestColor.name.includes(tone) &&
        !['Black', 'White', 'Charcoal'].includes(nearestColor.name)
    ) {
        return `${tone} ${nearestColor.name}`;
    }

    return nearestColor.name;
}

export function createCssVariables(palette) {
    const variables = palette
        .map((color, index) => {
            const colorName = getColorName(...color.rgb)
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-');

            return `  --color-${index + 1}-${colorName}: ${color.hex};`;
        })
        .join('\n');

    return `:root {\n${variables}\n}`;
}

export function createTextPalette(palette) {
    return palette
        .map((color, index) => {
            const name = getColorName(...color.rgb);
            return `${index + 1}. ${name} — ${color.hex}`;
        })
        .join('\n');
}

export function createJsonPalette(palette, paletteTitle) {
    const data = {
        name: paletteTitle,
        colors: palette.map((color) => ({
            name: getColorName(...color.rgb),
            hex: color.hex,
            rgb: {
                red: color.rgb[0],
                green: color.rgb[1],
                blue: color.rgb[2],
            },
            hsl: rgbToHsl(...color.rgb),
        })),
    };

    return JSON.stringify(data, null, 2);
}

export function getPaletteTitle(palette) {
    if (!palette.length) {
        return 'Extracted Palette';
    }

    const average = palette.reduce(
        (accumulator, color) => {
            const hsl = rgbToHsl(...color.rgb);

            return {
                hue: accumulator.hue + hsl.h,
                saturation: accumulator.saturation + hsl.s,
                lightness: accumulator.lightness + hsl.l,
            };
        },
        {
            hue: 0,
            saturation: 0,
            lightness: 0,
        },
    );

    const count = palette.length;
    const averageHue = average.hue / count;
    const averageSaturation = average.saturation / count;
    const averageLightness = average.lightness / count;

    if (averageSaturation < 13) {
        return averageLightness < 40
            ? 'Midnight Monochrome'
            : 'Soft Monochrome';
    }

    if (averageLightness < 28) {
        return 'After Dark';
    }

    if (averageLightness > 79) {
        return 'Morning Haze';
    }

    if (averageHue < 25 || averageHue >= 345) {
        return averageSaturation > 55
            ? 'Crimson Glow'
            : 'Dusty Rose';
    }

    if (averageHue < 55) {
        return averageLightness > 62
            ? 'Golden Morning'
            : 'Autumn Café';
    }

    if (averageHue < 85) {
        return 'Sunlit Meadow';
    }

    if (averageHue < 165) {
        return averageLightness > 60
            ? 'Botanical Mist'
            : 'Forest Study';
    }

    if (averageHue < 205) {
        return 'Coastal Air';
    }

    if (averageHue < 255) {
        return averageLightness > 60
            ? 'Blue Daydream'
            : 'Deep Ocean';
    }

    if (averageHue < 300) {
        return 'Violet Hour';
    }

    return averageLightness > 60
        ? 'Petal Light'
        : 'Berry Night';
}

export function sanitizeFileName(fileName) {
    const sanitizedName = fileName
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

    return sanitizedName || 'chroma-palette';
}

export function downloadTextFile(
    fileName,
    content,
    mimeType = 'text/plain',
) {
    const blob = new Blob([content], {
        type: `${mimeType};charset=utf-8`,
    });

    const fileUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = fileUrl;
    link.download = fileName;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(fileUrl);
}

function drawRoundedRectangle(
    context,
    x,
    y,
    width,
    height,
    radius,
) {
    const safeRadius = Math.min(radius, width / 2, height / 2);

    context.beginPath();
    context.moveTo(x + safeRadius, y);
    context.lineTo(x + width - safeRadius, y);
    context.quadraticCurveTo(
        x + width,
        y,
        x + width,
        y + safeRadius,
    );
    context.lineTo(x + width, y + height - safeRadius);
    context.quadraticCurveTo(
        x + width,
        y + height,
        x + width - safeRadius,
        y + height,
    );
    context.lineTo(x + safeRadius, y + height);
    context.quadraticCurveTo(
        x,
        y + height,
        x,
        y + height - safeRadius,
    );
    context.lineTo(x, y + safeRadius);
    context.quadraticCurveTo(x, y, x + safeRadius, y);
    context.closePath();
}

export function downloadPalettePng({
    palette,
    paletteTitle,
    fileName,
}) {
    if (!palette.length) {
        return;
    }

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (!context) {
        return;
    }

    const canvasWidth = 1400;
    const canvasHeight = 900;
    const horizontalPadding = 100;
    const stripTop = 250;
    const stripHeight = 320;
    const stripWidth = canvasWidth - horizontalPadding * 2;
    const colorWidth = stripWidth / palette.length;

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    context.fillStyle = '#F5F5F4';
    context.fillRect(0, 0, canvasWidth, canvasHeight);

    context.fillStyle = '#78716C';
    context.font = '700 22px Arial, sans-serif';
    context.fillText(
        'CHROMA EXTRACTOR',
        horizontalPadding,
        105,
    );

    context.fillStyle = '#18181B';
    context.font = '700 70px Arial, sans-serif';
    context.fillText(
        paletteTitle,
        horizontalPadding,
        190,
    );

    context.save();

    drawRoundedRectangle(
        context,
        horizontalPadding,
        stripTop,
        stripWidth,
        stripHeight,
        32,
    );

    context.clip();

    palette.forEach((color, index) => {
        context.fillStyle = color.hex;
        context.fillRect(
            horizontalPadding + index * colorWidth,
            stripTop,
            colorWidth + 1,
            stripHeight,
        );
    });

    context.restore();

    const detailsTop = 640;
    const detailsColumnWidth = stripWidth / palette.length;

    palette.forEach((color, index) => {
        const x = horizontalPadding + index * detailsColumnWidth;
        const colorName = getColorName(...color.rgb);

        context.fillStyle = '#18181B';
        context.font = '700 24px Arial, sans-serif';
        context.fillText(
            color.hex,
            x,
            detailsTop,
            detailsColumnWidth - 18,
        );

        context.fillStyle = '#78716C';
        context.font = '400 18px Arial, sans-serif';
        context.fillText(
            colorName,
            x,
            detailsTop + 36,
            detailsColumnWidth - 18,
        );
    });

    context.fillStyle = '#A8A29E';
    context.font = '400 18px Arial, sans-serif';
    context.fillText(
        'Generated locally from your image',
        horizontalPadding,
        820,
    );

    const link = document.createElement('a');

    link.download = fileName;
    link.href = canvas.toDataURL('image/png');
    link.click();
}
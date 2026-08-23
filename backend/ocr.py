import pytesseract
from PIL import Image, ImageOps, ImageEnhance, ImageFilter


def extract_text(image_path: str) -> str:
    """
    OCR extraction from medical laboratory reports.
    Uses multiple preprocessing passes and combines the results.
    """

    image = Image.open(image_path)

    # Convert to grayscale
    gray = ImageOps.grayscale(image)

    # Upscale image
    scale = 2
    gray = gray.resize(
        (gray.width * scale, gray.height * scale)
    )

    # Improve contrast
    gray = ImageEnhance.Contrast(gray).enhance(2.0)

    # Sharpen
    gray = gray.filter(ImageFilter.SHARPEN)

    texts = []

    # ---------------------------------------------------------
    # OCR pass 1
    # ---------------------------------------------------------
    text1 = pytesseract.image_to_string(
        gray,
        config="--oem 3 --psm 6"
    )

    texts.append(text1)

    # ---------------------------------------------------------
    # OCR pass 2
    # ---------------------------------------------------------
    text2 = pytesseract.image_to_string(
        gray,
        config="--oem 3 --psm 11"
    )

    texts.append(text2)

    # ---------------------------------------------------------
    # Return combined OCR text
    # ---------------------------------------------------------
    return "\n".join(texts)
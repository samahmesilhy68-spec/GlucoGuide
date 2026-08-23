"""
backend/ocr_parser.py

Extracts the 11 diabetes-model features from OCR text.

Important:
- Extracts only values that actually appear in the OCR text.
- Does NOT calculate missing values.
- Does NOT use external APIs.
- Keeps the existing successful extraction logic for:
  BMI, Weight, Height, Blood Pressure, Cholesterol.
- Adds tolerant extraction for glucose and HbA1c when OCR reverses
  the label/value order.
"""

import re
from typing import Optional, Dict, List

import re
from typing import Optional, Dict, List

print(">>> USING CURRENT OCR_PARSER.PY <<<")

from ocr import extract_text


# ============================================================
# NORMALIZATION
# ============================================================

def normalize_text(raw_text: str) -> str:

    if not raw_text:
        return ""

    text = raw_text.replace("\r\n", "\n").replace("\r", "\n")

    # Normalize separators
    text = text.replace("–", "-")
    text = text.replace("—", "-")
    text = text.replace("−", "-")
    text = text.replace("：", ":")
    text = text.replace("＝", "=")

    # OCR O/o -> 0 only when clearly numeric
    text = re.sub(r"(?<=\d)[oO](?=\d)", "0", text)
    text = re.sub(r"(?<=\d)[oO]\b", "0", text)
    text = re.sub(r"\b[oO](?=\d)", "0", text)

    # OCR I/l -> 1 only inside numeric contexts
    text = re.sub(r"(?<=\d)[lI](?=\d)", "1", text)

    # Normalize spaces but keep line structure
    text = re.sub(r"[ \t]+", " ", text)

    return text


def clean_lines(text: str) -> List[str]:

    lines = []

    for line in text.split("\n"):
        line = line.strip()

        if line:
            lines.append(line)

    return lines


# ============================================================
# NUMBER PATTERNS
# ============================================================

NUMBER = r"\d+(?:\.\d+)?"

NUMBER_RE = re.compile(
    rf"\b{NUMBER}\b"
)


# ============================================================
# LABELS
# ============================================================

LABELS = {

    "bmi": [
        r"\bbody\s*mass\s*index\b",
        r"\bbmi\b",
    ],

    "weight": [
        r"\bbody\s*weight\b",
        r"\bweight\b",
    ],

    "height": [
        r"\bheight\b",
    ],

    "age": [
        r"\bpatient\s*age\b",
        r"\bage\b",
    ],

    "gender": [
        r"\bgender\b",
        r"\bsex\b",
    ],

    "sbp": [
        r"\bsystolic\s*blood\s*pressure\b",
        r"\bsystolic\s*bp\b",
        r"\bblood\s*pressure\b",
        r"\bbp\b",
        r"\bsbp\b",
    ],

    "insulin": [
        r"\bfasting\s*insulin\b",
        r"\bserum\s*insulin\b",
        r"\binsulin\s*level\b",
        r"\binsulin\b",
    ],

    "cholesterol": [
        r"\btotal\s*cholesterol\b",
        r"\bcholesterol\s*total\b",
        r"\bcholesterol\b",
    ],

    "fasting_glucose": [
        r"\bfasting\s*blood\s*glucose\b",
        r"\bfasting\s*blood\s*sugar\b",
        r"\bfasting\s*glucose\b",
        r"\bglucose\s*fasting\b",
        r"\bfbs\b",
    ],

    "postprandial_glucose": [
        r"\bpost\s*prandial\s*blood\s*glucose\b",
        r"\bpostprandial\s*blood\s*glucose\b",
        r"\bpost\s*prandial\s*glucose\b",
        r"\bpostprandial\s*glucose\b",
        r"\b2\s*hours?\s*post\s*prandial\b",
        r"\bppbs\b",
    ],

    "hba1c": [
        r"\bglycated\s*hemoglobin\b",
        r"\bglycosylated\s*hemoglobin\b",
        r"\bhb\s*a\s*1\s*c\b",
        r"\bhba1c\b",
        r"\bhb\s*a\s*i\s*c\b",
        r"\bhbaic\b",
        r"\ba1c\b",
    ],
}


# ============================================================
# VALIDATION RANGES
# ============================================================

RANGES = {

    "bmi": (10, 80),

    "weight": (15, 300),

    "height": (0.4, 2.6),

    "age": (0, 120),

    "systolic_blood_pressure": (60, 260),

    "insulin_level": (0, 1000),

    "cholesterol_total": (50, 500),

    "glucose_fasting": (20, 500),

    "glucose_postprandial": (20, 700),

    "hba1c": (3, 20),
}


def valid_value(field: str, value: float) -> bool:

    if field not in RANGES:
        return True

    low, high = RANGES[field]

    return low <= value <= high


# ============================================================
# BASIC NUMBER EXTRACTION
# ============================================================

def numbers_in_text(text: str):

    return [
        float(x)
        for x in NUMBER_RE.findall(text)
    ]


# ============================================================
# LABEL + NUMBER SAME LINE
# ============================================================

def extract_near_label(
    line: str,
    labels: List[str],
    field: str,
) -> Optional[float]:

    numbers = []

    for label in labels:

        for match in re.finditer(
            label,
            line,
            flags=re.IGNORECASE,
        ):

            label_start = match.start()
            label_end = match.end()

            # --------------------------------------------
            # Numbers AFTER label
            # --------------------------------------------

            after_text = line[label_end:]

            after_numbers = list(
                re.finditer(
                    NUMBER,
                    after_text
                )
            )

            for n in after_numbers[:3]:

                value = float(n.group())

                if valid_value(field, value):

                    distance = n.start()

                    numbers.append(
                        (
                            distance,
                            value
                        )
                    )

            # --------------------------------------------
            # Numbers BEFORE label
            # --------------------------------------------

            before_text = line[:label_start]

            before_numbers = list(
                re.finditer(
                    NUMBER,
                    before_text
                )
            )

            for n in before_numbers[-3:]:

                value = float(n.group())

                if valid_value(field, value):

                    distance = label_start - n.end()

                    numbers.append(
                        (
                            distance,
                            value
                        )
                    )

    if not numbers:
        return None

    # Closest number to label wins
    numbers.sort(
        key=lambda x: x[0]
    )

    return numbers[0][1]


# ============================================================
# SPECIAL: BLOOD PRESSURE
# ============================================================

def extract_blood_pressure(
    lines: List[str]
) -> Optional[float]:

    patterns = LABELS["sbp"]

    for line in lines:

        if not any(
            re.search(p, line, re.IGNORECASE)
            for p in patterns
        ):
            continue

        # Example:
        # Blood pressure = 120/75

        match = re.search(
            r"\b(\d{2,3})\s*/\s*(\d{2,3})\b",
            line
        )

        if match:

            systolic = float(
                match.group(1)
            )

            if valid_value(
                "systolic_blood_pressure",
                systolic
            ):
                return systolic

        value = extract_near_label(
            line,
            patterns,
            "systolic_blood_pressure"
        )

        if value is not None:
            return value

    return None


# ============================================================
# GENDER
# ============================================================

def extract_gender(
    lines: List[str]
) -> Optional[str]:

    for line in lines:

        if re.search(
            r"\bfemale\b",
            line,
            re.IGNORECASE
        ):
            return "Female"

        if re.search(
            r"\bmale\b",
            line,
            re.IGNORECASE
        ):
            return "Male"

    return None


# ============================================================
# BMI
# ============================================================

def extract_bmi(
    lines: List[str]
) -> Optional[float]:

    for line in lines:

        value = extract_near_label(
            line,
            LABELS["bmi"],
            "bmi"
        )

        if value is not None:
            return value

    return None


# ============================================================
# WEIGHT
# ============================================================

def extract_weight(
    lines: List[str]
) -> Optional[float]:

    for line in lines:

        value = extract_near_label(
            line,
            LABELS["weight"],
            "weight"
        )

        if value is not None:
            return value

    return None


# ============================================================
# HEIGHT
# ============================================================

def extract_height(
    lines: List[str]
) -> Optional[float]:

    for line in lines:

        value = extract_near_label(
            line,
            LABELS["height"],
            "height"
        )

        if value is not None:
            return value

    return None


# ============================================================
# AGE
# ============================================================

def extract_age(
    lines: List[str]
) -> Optional[float]:

    for line in lines:

        value = extract_near_label(
            line,
            LABELS["age"],
            "age"
        )

        if value is not None:
            return value

    return None


# ============================================================
# CHOLESTEROL
# ============================================================

def extract_cholesterol(
    lines: List[str]
) -> Optional[float]:

    for line in lines:

        # IMPORTANT:
        # Do NOT confuse HDL / LDL / VLDL with total cholesterol.

        if re.search(
            r"\b(hdl|ldl|vldl|triglycerides?)\b",
            line,
            re.IGNORECASE
        ):
            continue

        value = extract_near_label(
            line,
            LABELS["cholesterol"],
            "cholesterol_total"
        )

        if value is not None:
            return value

    return None


# ============================================================
# INSULIN
# ============================================================

def extract_insulin(
    lines: List[str]
) -> Optional[float]:

    for line in lines:

        value = extract_near_label(
            line,
            LABELS["insulin"],
            "insulin_level"
        )

        if value is not None:
            return value

    return None


# ============================================================
# FASTING GLUCOSE
# ============================================================

def extract_fasting_glucose(
    lines: List[str]
) -> Optional[float]:

    # --------------------------------------------
    # First: normal label -> value
    # --------------------------------------------

    for line in lines:

        value = extract_near_label(
            line,
            LABELS["fasting_glucose"],
            "glucose_fasting"
        )

        if value is not None:
            return value

    # --------------------------------------------
    # OCR fallback
    #
    # Some reports become:
    #
    # 96 = ... mg/dl
    #
    # without the word "fasting".
    #
    # We ONLY accept a standalone glucose-like
    # value if the line contains glucose/sugar
    # context.
    # --------------------------------------------

    for line in lines:

        lower = line.lower()

        if not re.search(
            r"(glucose|sugar|mg\s*/?\s*dl)",
            lower
        ):
            continue

        # Do not use HbA1c percentage
        if "%" in line:
            continue

        values = numbers_in_text(line)

        for value in values:

            if valid_value(
                "glucose_fasting",
                value
            ):

                # Avoid dates / years
                if value >= 1000:
                    continue

                return value

    return None


# ============================================================
# POSTPRANDIAL GLUCOSE
# ============================================================

def extract_postprandial_glucose(
    lines: List[str]
) -> Optional[float]:

    for line in lines:

        value = extract_near_label(
            line,
            LABELS["postprandial_glucose"],
            "glucose_postprandial"
        )

        if value is not None:
            return value

    return None


# ============================================================
# HbA1c
# ============================================================

def extract_hba1c(
    lines: List[str]
) -> Optional[float]:

    # --------------------------------------------
    # 1. Normal:
    #
    # HbA1c = 5.5 %
    # --------------------------------------------

    for line in lines:

        # Estimated average glucose is NOT HbA1c
        if re.search(
            r"estimated\s+average\s+glucose|\beag\b",
            line,
            re.IGNORECASE
        ):
            continue

        value = extract_near_label(
            line,
            LABELS["hba1c"],
            "hba1c"
        )

        if value is not None:
            return value

    # --------------------------------------------
    # 2. OCR reversed layout
    #
    # Example from your report:
    #
    # 5.50 = roSl ... %
    #
    # OCR lost the HbA1c label.
    #
    # We only accept percentage values in
    # plausible HbA1c range.
    # --------------------------------------------

    for line in lines:

        if "%" not in line:
            continue

        values = numbers_in_text(line)

        for value in values:

            if valid_value(
                "hba1c",
                value
            ):

                return value

    return None


# ============================================================
# MAIN EXTRACTION
# ============================================================

def extract_lab_results(
    text: str
) -> Dict:

    normalized = normalize_text(
        text or ""
    )

    lines = clean_lines(
        normalized
    )

    results = {

        "bmi": extract_bmi(lines),

        "weight": extract_weight(lines),

        "height": extract_height(lines),

        "age": extract_age(lines),

        "gender": extract_gender(lines),

        "systolic_blood_pressure":
            extract_blood_pressure(lines),

        "insulin_level":
            extract_insulin(lines),

        "cholesterol_total":
            extract_cholesterol(lines),

        "glucose_fasting":
            extract_fasting_glucose(lines),

        "hba1c":
            extract_hba1c(lines),

        "glucose_postprandial":
            extract_postprandial_glucose(lines),
    }

    return results


# ============================================================
# TESTING
# ============================================================

def main():

    image_path = input(
        "Enter path to the medical report image: "
    ).strip()

    # Handle accidental quotes around Windows paths
    image_path = image_path.strip('"').strip("'")

    print("\nRunning OCR...")

    try:

        # ----------------------------------------------------
        # OCR
        # ----------------------------------------------------

        raw_text = extract_text(
            image_path
        )

        print("\n")
        print("=" * 70)
        print("RAW OCR TEXT")
        print("=" * 70)

        print(raw_text)

        print("=" * 70)

        # ----------------------------------------------------
        # NORMALIZED TEXT
        # ----------------------------------------------------

        normalized = normalize_text(
            raw_text
        )

        print("\n")
        print("=" * 70)
        print("NORMALIZED OCR TEXT")
        print("=" * 70)

        print(normalized)

        print("=" * 70)

        # ----------------------------------------------------
        # EXTRACT FEATURES
        # ----------------------------------------------------

        results = extract_lab_results(
            raw_text
        )

        print("\n")
        print("=" * 70)
        print("EXTRACTED LAB VALUES")
        print("=" * 70)

        for key, value in results.items():

            print(
                f"{key}: {value}"
            )

        print("=" * 70)

    except Exception as e:

        print("\n")
        print("=" * 70)
        print("OCR/PARSER ERROR")
        print("=" * 70)

        print(str(e))

        print("=" * 70)


# ============================================================
# RUN
# ============================================================

if __name__ == "__main__":
    main()
import re


def is_valid_college_email(email: str, allowed_domains: list[str] = None) -> bool:
    """Optionally restrict to college email domains."""
    if not allowed_domains:
        return True
    domain = email.split("@")[-1].lower()
    return domain in allowed_domains


def is_strong_password(password: str) -> tuple[bool, str]:
    if len(password) < 8:
        return False, "Password must be at least 8 characters"
    if not re.search(r"[A-Za-z]", password):
        return False, "Password must contain at least one letter"
    if not re.search(r"\d", password):
        return False, "Password must contain at least one number"
    return True, ""


def sanitize_filename(filename: str) -> str:
    """Remove potentially dangerous characters from filenames."""
    return re.sub(r"[^\w.\-]", "_", filename)

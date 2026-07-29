from passlib.context import CryptContext

# CryptContext manages the password hashing scheme and enforces secure defaults.
# bcrypt_sha256 hashes the password with SHA-256 before bcrypt, avoiding the
# native bcrypt 72-byte input limit while preserving strong adaptive hashing.
pwd_context = CryptContext(schemes=["bcrypt_sha256"], deprecated="auto")


def hash_password(password: str) -> str:
    """Hash a plain-text password using bcrypt-sha256.

    bcrypt_sha256 first hashes the password with SHA-256 and then applies bcrypt.
    This avoids the native bcrypt 72-byte password length limit while still
    providing a secure salted adaptive hash for storage.

    Args:
        password: The plain-text password provided by the user.

    Returns:
        A bcrypt_sha256 hash string suitable for storage in the database.
    """
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a plain-text password against a stored bcrypt hash.

    The verification process re-computes the bcrypt hash using the salt and cost
    embedded in the stored hash, then compares the results in a timing-safe manner.

    Args:
        plain_password: The plain-text password submitted during login.
        hashed_password: The stored bcrypt hash retrieved from the database.

    Returns:
        True when the password matches, otherwise False.
    """
    return pwd_context.verify(plain_password, hashed_password)


# Compatibility alias for existing code that may still reference get_password_hash.
get_password_hash = hash_password

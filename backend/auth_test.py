import json
import os
import sqlite3
from urllib import error, request

base = "http://127.0.0.1:8000"


def post(path, payload):
    data = json.dumps(payload).encode("utf-8")
    req = request.Request(
        base + path,
        data=data,
        method="POST",
        headers={"Content-Type": "application/json"},
    )
    try:
        with request.urlopen(req, timeout=10) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except error.HTTPError as exc:
        body = exc.read().decode("utf-8")
        try:
            return exc.code, json.loads(body)
        except Exception:
            return exc.code, body
    except Exception as exc:
        return "ERR", str(exc)


def get(path, token=None):
    headers = {}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = request.Request(base + path, headers=headers)
    try:
        with request.urlopen(req, timeout=10) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except error.HTTPError as exc:
        body = exc.read().decode("utf-8")
        try:
            return exc.code, json.loads(body)
        except Exception:
            return exc.code, body
    except Exception as exc:
        return "ERR", str(exc)


def main():
    if os.path.exists("stylesense.db"):
        os.remove("stylesense.db")

    # Confirm backend is up
    status, _ = get("/docs")
    print(json.dumps({"docs_status": status}, indent=2))

    username = "testuser"
    email = "testuser@example.com"
    password = "Password123!"

    results = {}

    status, body = post("/api/auth/register", {"username": username, "email": email, "password": password})
    results["register_status"] = status
    results["register_body"] = body

    conn = sqlite3.connect("stylesense.db")
    cur = conn.cursor()
    try:
        cur.execute("SELECT username, email, hashed_password FROM users WHERE email=?", (email,))
        row = cur.fetchone()
    except sqlite3.OperationalError as exc:
        row = None
        results["db_error"] = str(exc)

    results["db_user_row"] = row
    results["password_hash_stored"] = bool(row and row[2])
    results["hash_is_bcrypt_sha256"] = bool(row and isinstance(row[2], str) and row[2].startswith("$bcrypt-sha256$"))

    status, body = post("/api/auth/login", {"email": email, "password": password})
    results["login_status"] = status
    results["login_body"] = body
    access_token = body.get("access_token") if isinstance(body, dict) else None
    results["access_token_present"] = bool(access_token)
    results["token_type"] = body.get("token_type") if isinstance(body, dict) else None

    status, body = get("/api/users/me", token=access_token)
    results["me_status"] = status
    results["me_body"] = body

    status, body = post("/api/auth/register", {"username": "otheruser", "email": email, "password": password})
    results["duplicate_email_status"] = status
    results["duplicate_email_body"] = body

    status, body = post("/api/auth/register", {"username": username, "email": "other@example.com", "password": password})
    results["duplicate_username_status"] = status
    results["duplicate_username_body"] = body

    status, body = post("/api/auth/login", {"email": email, "password": "WrongPassword1!"})
    results["wrong_password_status"] = status
    results["wrong_password_body"] = body

    status, body = get("/api/users/me", token="invalid.token.value")
    results["invalid_jwt_status"] = status
    results["invalid_jwt_body"] = body

    # create an expired token using local app config
    try:
        from app.core.config import settings
        from app.core.jwt import create_access_token

        original = settings.ACCESS_TOKEN_EXPIRE_MINUTES
        settings.ACCESS_TOKEN_EXPIRE_MINUTES = -1
        expired_token = create_access_token({"sub": "1", "email": email})
        settings.ACCESS_TOKEN_EXPIRE_MINUTES = original

        status, body = get("/api/users/me", token=expired_token)
        results["expired_jwt_status"] = status
        results["expired_jwt_body"] = body
    except Exception as exc:
        results["expired_jwt_error"] = str(exc)

    try:
        cur.execute("SELECT COUNT(*) FROM users")
        results["users_count"] = cur.fetchone()[0]
    except sqlite3.OperationalError as exc:
        results["users_count_error"] = str(exc)
    finally:
        conn.close()

    print(json.dumps(results, indent=2))


if __name__ == "__main__":
    main()

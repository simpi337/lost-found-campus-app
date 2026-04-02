from fastapi.testclient import TestClient


def test_register(client: TestClient):
    res = client.post("/api/v1/auth/register", json={
        "name": "Test User",
        "email": "test@college.edu",
        "college_id": "TEST001",
        "password": "password123"
    })
    assert res.status_code == 201
    data = res.json()
    assert "access_token" in data
    assert data["user"]["email"] == "test@college.edu"


def test_register_duplicate_email(client: TestClient):
    payload = {"name": "User A", "email": "dup@college.edu", "college_id": "DUP001", "password": "pass1234"}
    client.post("/api/v1/auth/register", json=payload)
    res = client.post("/api/v1/auth/register", json={**payload, "college_id": "DUP002"})
    assert res.status_code == 400


def test_login(client: TestClient):
    client.post("/api/v1/auth/register", json={
        "name": "Login User", "email": "login@college.edu",
        "college_id": "LGN001", "password": "mypassword1"
    })
    res = client.post("/api/v1/auth/login", json={"email": "login@college.edu", "password": "mypassword1"})
    assert res.status_code == 200
    assert "access_token" in res.json()


def test_login_wrong_password(client: TestClient):
    res = client.post("/api/v1/auth/login", json={"email": "login@college.edu", "password": "wrongpass"})
    assert res.status_code == 401

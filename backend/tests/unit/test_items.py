import pytest
from fastapi.testclient import TestClient


def get_auth_token(client, suffix=""):
    res = client.post("/api/v1/auth/register", json={
        "name": f"Item User {suffix}", "email": f"item{suffix}@college.edu",
        "college_id": f"ITEM{suffix}01", "password": "pass1234"
    })
    return res.json()["access_token"]


def auth_headers(token):
    return {"Authorization": f"Bearer {token}"}


def test_create_item(client: TestClient):
    token = get_auth_token(client, "A")
    res = client.post("/api/v1/items", json={
        "title": "Red Wallet", "category": "wallet",
        "status": "lost", "location": "Canteen Block B"
    }, headers=auth_headers(token))
    assert res.status_code == 201
    assert res.json()["title"] == "Red Wallet"


def test_list_items(client: TestClient):
    res = client.get("/api/v1/items")
    assert res.status_code == 200
    assert isinstance(res.json(), list)


def test_filter_by_status(client: TestClient):
    res = client.get("/api/v1/items?status=lost")
    assert res.status_code == 200
    for item in res.json():
        assert item["status"] == "lost"


def test_get_item_not_found(client: TestClient):
    res = client.get("/api/v1/items/00000000-0000-0000-0000-000000000000")
    assert res.status_code == 404

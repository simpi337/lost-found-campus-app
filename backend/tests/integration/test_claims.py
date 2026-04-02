from fastapi.testclient import TestClient


def register_and_token(client, name, email, college_id):
    res = client.post("/api/v1/auth/register", json={
        "name": name, "email": email, "college_id": college_id, "password": "pass1234"
    })
    return res.json()["access_token"]


def auth(token):
    return {"Authorization": f"Bearer {token}"}


def test_claim_flow(client: TestClient):
    # Reporter creates a lost item
    reporter_token = register_and_token(client, "Reporter", "reporter@c.edu", "RPT001")
    item_res = client.post("/api/v1/items", json={
        "title": "Blue Notebook", "category": "books",
        "status": "lost", "location": "Library"
    }, headers=auth(reporter_token))
    assert item_res.status_code == 201
    item_id = item_res.json()["id"]

    # Claimant submits a claim
    claimant_token = register_and_token(client, "Claimant", "claimant@c.edu", "CLM001")
    claim_res = client.post("/api/v1/claims", json={
        "item_id": item_id,
        "proof_description": "It has my name written inside the cover: John Doe 2022."
    }, headers=auth(claimant_token))
    assert claim_res.status_code == 201
    claim_id = claim_res.json()["id"]
    assert claim_res.json()["status"] == "pending"

    # Reporter approves the claim
    approve_res = client.put(f"/api/v1/claims/{claim_id}/approve", headers=auth(reporter_token))
    assert approve_res.status_code == 200
    assert approve_res.json()["status"] == "approved"

    # Item should now be marked claimed
    item_after = client.get(f"/api/v1/items/{item_id}").json()
    assert item_after["status"] == "claimed"


def test_duplicate_claim_rejected(client: TestClient):
    reporter_token = register_and_token(client, "Reporter2", "reporter2@c.edu", "RPT002")
    item_res = client.post("/api/v1/items", json={
        "title": "Green Bottle", "category": "other",
        "status": "found", "location": "Gym"
    }, headers=auth(reporter_token))
    item_id = item_res.json()["id"]

    claimant_token = register_and_token(client, "Claimant2", "claimant2@c.edu", "CLM002")
    client.post("/api/v1/claims", json={"item_id": item_id, "proof_description": "It's mine"}, headers=auth(claimant_token))
    res2 = client.post("/api/v1/claims", json={"item_id": item_id, "proof_description": "It's mine again"}, headers=auth(claimant_token))
    assert res2.status_code == 400

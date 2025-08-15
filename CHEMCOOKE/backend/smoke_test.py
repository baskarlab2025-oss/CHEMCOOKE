
# Simple backend smoke test: import app and call endpoints with TestClient
import json
from APP.main import app
from fastapi.testclient import TestClient

def main():
    client = TestClient(app)
    r = client.get("/")
    assert r.status_code == 200
    r = client.post("/api/chat", json={"message":"Test greener solvents."})
    assert r.status_code == 200
    r = client.post("/api/reaction/qna", json={"reactants":["benzene"],"additional_reagents":[]})
    assert r.status_code == 200
    r = client.post("/api/reaction/diagram", json={"description":"test"})
    assert r.status_code == 200
    print("OK")

if __name__ == "__main__":
    main()

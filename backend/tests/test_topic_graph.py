from fastapi.testclient import TestClient
from app.main import app
from app.routers.topic_graph import build_topic_graph_order, compute_bfs_dfs

client = TestClient(app)


def test_graph_order_helper():
    topics = ["Graphs", "BFS", "DFS", "Greedy"]
    dependencies = [("Graphs", "BFS"), ("BFS", "DFS"), ("Greedy", "Graphs")]
    graph = build_topic_graph_order(topics, dependencies)
    bfs_order, dfs_order = compute_bfs_dfs(graph, topics)

    assert graph == {
        "Graphs": ["BFS"],
        "BFS": ["DFS"],
        "DFS": [],
        "Greedy": ["Graphs"],
    }
    assert bfs_order[0] == "Greedy"
    assert dfs_order[0] == "Greedy"
    assert "DFS" in bfs_order and "DFS" in dfs_order


def test_recommend_topics_requires_auth():
    response = client.post("/api/ai/recommend", json={"topics": ["A"]})
    assert response.status_code == 401

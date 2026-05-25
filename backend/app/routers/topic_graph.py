from fastapi import APIRouter, Depends, HTTPException
from typing import Dict, List, Tuple
from ..auth import require_role
from ..schemas import GraphTopicRequest
from collections import deque

router = APIRouter()


def build_topic_graph_order(topics: List[str], dependencies: List[Tuple[str, str]]) -> Dict[str, List[str]]:
    graph = {topic: [] for topic in topics}
    for source, target in dependencies:
        if source not in graph or target not in graph:
            raise HTTPException(status_code=400, detail=f"Dependency includes unknown topic: {source} -> {target}")
        graph[source].append(target)
    return graph


def compute_bfs_dfs(graph: Dict[str, List[str]], topics: List[str]):
    bfs_order = []
    visited = set()
    queue = deque([topic for topic in topics if all(topic != target for neighbors in graph.values() for target in neighbors)])
    while queue:
        current = queue.popleft()
        if current in visited:
            continue
        visited.add(current)
        bfs_order.append(current)
        for neighbor in graph[current]:
            if neighbor not in visited:
                queue.append(neighbor)

    dfs_order = []
    visited.clear()

    def dfs(node: str):
        if node in visited:
            return
        visited.add(node)
        dfs_order.append(node)
        for neighbor in graph[node]:
            dfs(neighbor)

    for topic in topics:
        if topic not in visited:
            dfs(topic)

    return bfs_order, dfs_order


@router.post("/recommend")
def recommend_topics(payload: GraphTopicRequest, current_user: dict = Depends(require_role(["student", "faculty"]))):
    if not payload.topics:
        raise HTTPException(status_code=400, detail="At least one topic is required")

    graph = build_topic_graph_order(payload.topics, payload.dependencies)
    bfs_order, dfs_order = compute_bfs_dfs(graph, payload.topics)

    return {
        "graph": graph,
        "bfs_order": bfs_order,
        "dfs_order": dfs_order,
        "description": "Use BFS for shorter dependency paths and DFS for deep topic exploration.",
        "complexity": {
            "time": "O(V + E)",
            "space": "O(V + E)",
        },
    }

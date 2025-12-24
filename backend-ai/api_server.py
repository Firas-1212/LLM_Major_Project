# api_server.py - FastAPI wrapper for Legal AI Assistant
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
from pydantic import BaseModel
from typing import Optional, List
from legal_ai_assistant import legal_assistant
import os
from pathlib import Path

app = FastAPI(title="LegitAI Legal Assistant API", version="1.0.0")
# Root and favicon routes
@app.get("/", response_class=JSONResponse)
async def root():
    return {"status": "ok", "message": "Legal AI Assistant API is running"}

static_path = Path(__file__).parent / "static"
favicon_file = static_path / "favicon.ico"


@app.get("/favicon.ico")
async def favicon():
    if favicon_file.exists():
        return FileResponse(favicon_file)
    return JSONResponse({"detail": "favicon not found"}, status_code=404)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request models
class QueryRequest(BaseModel):
    query: str

class FactRequest(BaseModel):
    fact: str
    source: Optional[str] = "User Input"
    jurisdiction: Optional[str] = "India"

@app.get("/health")
def health():
    return {"status": "ok", "service": "LegitAI Legal Assistant API"}

@app.post("/api/legal/query")
def process_legal_query(request: QueryRequest):
    """Process a legal query with XAI explanations"""
    try:
        result = legal_assistant.process_legal_query(request.query)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/legal/add-fact")
def add_legal_fact(request: FactRequest):
    """Add a legal fact to the knowledge base"""
    try:
        success = legal_assistant.add_reference_fact(
            request.fact,
            request.source,
            request.jurisdiction
        )
        if success:
            return {
                "success": True,
                "message": f"Fact added. Total: {len(legal_assistant.reference_facts)}"
            }
        else:
            return {
                "success": False,
                "message": "Fact rejected (duplicate or invalid)"
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/legal/search")
def search_legal_facts(q: str, k: int = 5):
    """Search for similar legal facts"""
    try:
        similar_facts, scores = legal_assistant.search_similar_facts(q, top_k=k)
        results = []
        for fact, score in zip(similar_facts, scores):
            results.append({
                "fact": fact,
                "score": float(score)
            })
        return {
            "query": q,
            "results": results
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/legal/analytics")
def get_analytics():
    """Get system analytics"""
    try:
        return legal_assistant.get_system_analytics()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/legal/stats")
def get_stats():
    """Get knowledge base statistics"""
    try:
        return {
            "total_facts": len(legal_assistant.reference_facts),
            "total_queries": len(legal_assistant.query_history),
            "system_status": "Production Ready"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8001))
    uvicorn.run(app, host="0.0.0.0", port=port)


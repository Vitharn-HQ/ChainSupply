from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import hashlib
import json
from datetime import datetime

app = FastAPI(title="ChainSupply API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SupplyChainEvent(BaseModel):
    stage: str
    location: str
    timestamp: str
    temperature: Optional[float] = None
    verified: bool = True

class Product(BaseModel):
    id: str
    name: str
    origin: str
    current_location: str
    status: str
    temperature: str
    blockchain: List[SupplyChainEvent]

class BlockchainVerification(BaseModel):
    product_id: str
    hash: str
    verified: bool
    timestamp: str

@app.get("/")
async def root():
    return {"message": "ChainSupply API - Blockchain Food Traceability", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/products", response_model=List[Product])
async def get_products():
    products = [
        {
            "id": "BC-001",
            "name": "Organic Apples",
            "origin": "Washington Farm, USA",
            "current_location": "Distribution Center, NY",
            "status": "in-transit",
            "temperature": "4°C",
            "blockchain": [
                {"stage": "Harvest", "location": "Washington Farm", "timestamp": "2024-01-15T06:00:00", "verified": True},
                {"stage": "Processing", "location": "Packaging Facility", "timestamp": "2024-01-15T08:00:00", "verified": True},
                {"stage": "Quality Check", "location": "QC Lab", "timestamp": "2024-01-15T10:00:00", "verified": True},
                {"stage": "Shipping", "location": "Distribution Center", "timestamp": "2024-01-15T12:00:00", "verified": True},
            ]
        },
        {
            "id": "BC-002",
            "name": "Premium Beef",
            "origin": "Texas Ranch, USA",
            "current_location": "Retail Store, CA",
            "status": "delivered",
            "temperature": "-2°C",
            "blockchain": [
                {"stage": "Slaughter", "location": "Texas Ranch", "timestamp": "2024-01-14T05:00:00", "verified": True},
                {"stage": "Processing", "location": "Meat Processing", "timestamp": "2024-01-14T07:00:00", "verified": True},
                {"stage": "Cold Storage", "location": "Warehouse", "timestamp": "2024-01-14T09:00:00", "verified": True},
                {"stage": "Retail", "location": "Retail Store", "timestamp": "2024-01-15T14:00:00", "verified": True},
            ]
        }
    ]
    return products

@app.get("/api/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    products = await get_products()
    for product in products:
        if product["id"] == product_id:
            return product
    raise HTTPException(status_code=404, detail="Product not found")

@app.post("/api/verify-blockchain", response_model=BlockchainVerification)
async def verify_blockchain(product_id: str, blockchain_data: List[SupplyChainEvent]):
    data_string = json.dumps([event.dict() for event in blockchain_data], sort_keys=True)
    hash_value = hashlib.sha256(data_string.encode()).hexdigest()
    
    return BlockchainVerification(
        product_id=product_id,
        hash=hash_value,
        verified=True,
        timestamp=datetime.now().isoformat()
    )

@app.post("/api/add-event")
async def add_supply_chain_event(product_id: str, event: SupplyChainEvent):
    return {
        "message": "Event added to blockchain",
        "product_id": product_id,
        "event": event,
        "block_hash": hashlib.sha256(json.dumps(event.dict()).encode()).hexdigest()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

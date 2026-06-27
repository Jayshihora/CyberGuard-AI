"""
CyberGuard AI — Scans Router
Stub endpoints for network and website scanning.
Scanner functionality will be implemented in a future milestone.
"""

from datetime import datetime, timezone
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import ScanRequest, ScanResponse, TokenData
from app.models import ScanResult, ScanStatus, ThreatLevel
from app.utils import get_current_user_token

router = APIRouter(prefix="/scans", tags=["Scans"])


@router.post(
    "/network",
    response_model=ScanResponse,
    status_code=status.HTTP_202_ACCEPTED,
    summary="[STUB] Initiate a network scan",
)
def network_scan(
    payload: ScanRequest,
    token_data: TokenData = Depends(get_current_user_token),
    db: Session = Depends(get_db),
):
    """
    Stub endpoint: Creates a pending scan record.
    Full scanning functionality will be implemented in a future milestone.
    """
    scan = ScanResult(
        scan_type=payload.scan_type,
        target=payload.target,
        status=ScanStatus.PENDING,
        owner_id=token_data.user_id,
    )
    db.add(scan)
    db.commit()
    db.refresh(scan)
    return scan


@router.post(
    "/website",
    response_model=ScanResponse,
    status_code=status.HTTP_202_ACCEPTED,
    summary="[STUB] Initiate a website scan",
)
def website_scan(
    payload: ScanRequest,
    token_data: TokenData = Depends(get_current_user_token),
    db: Session = Depends(get_db),
):
    """
    Stub endpoint: Creates a pending scan record.
    Full scanning functionality will be implemented in a future milestone.
    """
    scan = ScanResult(
        scan_type=payload.scan_type,
        target=payload.target,
        status=ScanStatus.PENDING,
        owner_id=token_data.user_id,
    )
    db.add(scan)
    db.commit()
    db.refresh(scan)
    return scan


@router.get(
    "/",
    response_model=list[ScanResponse],
    summary="List all scans for the current user",
)
def list_scans(
    token_data: TokenData = Depends(get_current_user_token),
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 50,
):
    """Return paginated list of scans owned by the current user."""
    scans = (
        db.query(ScanResult)
        .filter(ScanResult.owner_id == token_data.user_id)
        .offset(skip)
        .limit(limit)
        .all()
    )
    return scans


@router.get(
    "/{scan_id}",
    response_model=ScanResponse,
    summary="Get details of a specific scan",
)
def get_scan(
    scan_id: int,
    token_data: TokenData = Depends(get_current_user_token),
    db: Session = Depends(get_db),
):
    """Return details for a specific scan by ID."""
    from fastapi import HTTPException
    scan = (
        db.query(ScanResult)
        .filter(ScanResult.id == scan_id, ScanResult.owner_id == token_data.user_id)
        .first()
    )
    if not scan:
        raise HTTPException(status_code=404, detail="Scan not found.")
    return scan

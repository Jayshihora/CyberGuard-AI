"""
CyberGuard AI — Reports Router
CRUD endpoints for security reports.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.schemas import ReportCreate, ReportResponse, TokenData
from app.models import Report
from app.utils import get_current_user_token

router = APIRouter(prefix="/reports", tags=["Reports"])


@router.post(
    "/",
    response_model=ReportResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new security report",
)
def create_report(
    payload: ReportCreate,
    token_data: TokenData = Depends(get_current_user_token),
    db: Session = Depends(get_db),
):
    """Create a new security report authored by the current user."""
    report = Report(**payload.model_dump(), author_id=token_data.user_id)
    db.add(report)
    db.commit()
    db.refresh(report)
    return report


@router.get(
    "/",
    response_model=List[ReportResponse],
    summary="List all reports for the current user",
)
def list_reports(
    token_data: TokenData = Depends(get_current_user_token),
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 50,
):
    """Return paginated list of reports authored by the current user."""
    reports = (
        db.query(Report)
        .filter(Report.author_id == token_data.user_id)
        .offset(skip)
        .limit(limit)
        .all()
    )
    return reports


@router.get(
    "/{report_id}",
    response_model=ReportResponse,
    summary="Get a specific report",
)
def get_report(
    report_id: int,
    token_data: TokenData = Depends(get_current_user_token),
    db: Session = Depends(get_db),
):
    """Return a specific report by ID (must be owned by the current user)."""
    report = (
        db.query(Report)
        .filter(Report.id == report_id, Report.author_id == token_data.user_id)
        .first()
    )
    if not report:
        raise HTTPException(status_code=404, detail="Report not found.")
    return report


@router.delete(
    "/{report_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a report",
)
def delete_report(
    report_id: int,
    token_data: TokenData = Depends(get_current_user_token),
    db: Session = Depends(get_db),
):
    """Permanently delete a report."""
    report = (
        db.query(Report)
        .filter(Report.id == report_id, Report.author_id == token_data.user_id)
        .first()
    )
    if not report:
        raise HTTPException(status_code=404, detail="Report not found.")
    db.delete(report)
    db.commit()

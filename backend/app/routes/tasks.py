from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .. import models, schemas
from ..database import SessionLocal
from ..auth import get_current_user
from .. import models
from typing import Optional

router = APIRouter(prefix="/tasks")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/tasks")
def create_task(task: schemas.TaskCreate,
                db: Session = Depends(get_db),
                current_user: models.User = Depends(get_current_user)):

    new_task = models.Task(
        title=task.title,
        description=task.description,
        completed=task.completed,
        user_id=current_user.id
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return new_task



@router.get("/tasks")
def get_tasks(completed: Optional[bool] = None,
              db: Session = Depends(get_db),
              current_user: models.User = Depends(get_current_user)):

    query = db.query(models.Task).filter(
        models.Task.user_id == current_user.id
    )

    if completed is not None:
        query = query.filter(models.Task.completed == completed)

    tasks = query.all()

    return tasks

@router.put("/tasks/{task_id}")
def update_task(task_id: int,
                task: schemas.TaskCreate,
                db: Session = Depends(get_db),
                current_user: models.User = Depends(get_current_user)):

    existing_task = db.query(models.Task).filter(
        models.Task.id == task_id,
        models.Task.user_id == current_user.id
    ).first()

    if not existing_task:
        raise HTTPException(status_code=404, detail="Task not found")

    existing_task.title = task.title
    existing_task.description = task.description
    existing_task.completed = task.completed

    db.commit()
    db.refresh(existing_task)

    return existing_task

@router.delete("/tasks/{task_id}")
def delete_task(task_id: int,
                db: Session = Depends(get_db),
                current_user: models.User = Depends(get_current_user)):

    task = db.query(models.Task).filter(
        models.Task.id == task_id,
        models.Task.user_id == current_user.id
    ).first()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    db.delete(task)
    db.commit()

    return {"message": "Task deleted successfully"}
from datetime import date, datetime, timedelta, timezone
import random
import string
from typing import List, Optional

import bcrypt
import jwt
import psycopg
from psycopg.rows import dict_row
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel

app = FastAPI(title="Momozzy Pet Care API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_CONFIG = {
    "host": "localhost",
    "port": 5432,
    "dbname": "momozzy_care",
    "user": "postgres",
    "password": "momozzy123",
}

JWT_SECRET = "momozzy-care-jwt-secret-2026"
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_HOURS = 24

security = HTTPBearer()


def get_db():
    return psycopg.connect(**DB_CONFIG, row_factory=dict_row)


def hash_password(plain_password: str) -> str:
    return bcrypt.hashpw(plain_password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))


def create_access_token(user: dict) -> str:
    payload = {
        "sub": user["username"],
        "user_id": user["id"],
        "full_name": user["full_name"],
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRE_HOURS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        username = payload.get("sub")
        if not username:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token tidak valid.")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Sesi login sudah habis, silakan login ulang.")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token autentikasi tidak valid.")

    with get_db() as conn, conn.cursor() as cur:
        cur.execute(
            "SELECT id, username, full_name, created_at FROM users WHERE username = %s;",
            (username,),
        )
        user = cur.fetchone()
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Akun tidak ditemukan.")
        return user


@app.on_event("startup")
def seed_default_admin():
    with get_db() as conn, conn.cursor() as cur:
        cur.execute("SELECT id FROM users WHERE username = %s;", ("admin",))
        if not cur.fetchone():
            cur.execute(
                "INSERT INTO users (username, password, full_name) VALUES (%s, %s, %s);",
                ("admin", hash_password("admin123"), "Admin Momozzy"),
            )
            conn.commit()


# ===================== SCHEMAS =====================

class RegisterInput(BaseModel):
    username: str
    password: str
    full_name: Optional[str] = "Admin Momozzy"


class LoginInput(BaseModel):
    username: str
    password: str


class PetInput(BaseModel):
    name: str
    type: str = "Kucing"
    breed: Optional[str] = ""
    note: Optional[str] = ""


class BookingCreate(BaseModel):
    branch_code: str
    owner_name: str
    phone_number: Optional[str] = ""
    check_in: date
    check_out: date
    pickup_service: bool = False
    grooming_service: bool = False
    total_price: int = 0
    pets: List[PetInput]


class StatusUpdateInput(BaseModel):
    status: str


class DailyReportInput(BaseModel):
    booking_id: int
    appetite_status: str
    activity_note: str
    health_status: str = "Sehat & Aktif"


# ===================== AUTH ENDPOINTS =====================

@app.post("/api/auth/register", status_code=201)
def register_user(payload: RegisterInput):
    username = payload.username.strip().lower()
    if len(username) < 3:
        raise HTTPException(status_code=400, detail="Username minimal 3 karakter.")
    if len(payload.password) < 6:
        raise HTTPException(status_code=400, detail="Password minimal 6 karakter.")

    with get_db() as conn, conn.cursor() as cur:
        cur.execute("SELECT id FROM users WHERE username = %s;", (username,))
        if cur.fetchone():
            raise HTTPException(status_code=400, detail="Username sudah dipakai.")

        cur.execute(
            """
            INSERT INTO users (username, password, full_name)
            VALUES (%s, %s, %s)
            RETURNING id, username, full_name, created_at;
            """,
            (username, hash_password(payload.password), payload.full_name.strip() or "Admin Momozzy"),
        )
        new_user = cur.fetchone()
        conn.commit()
        return {"message": "Registrasi berhasil", "user": new_user}


@app.post("/api/auth/login")
def login_user(payload: LoginInput):
    username = payload.username.strip().lower()
    with get_db() as conn, conn.cursor() as cur:
        cur.execute(
            "SELECT id, username, password, full_name, created_at FROM users WHERE username = %s;",
            (username,),
        )
        user = cur.fetchone()
        if not user or not verify_password(payload.password, user["password"]):
            raise HTTPException(status_code=401, detail="Username atau password salah.")

        token = create_access_token(user)
        return {
            "access_token": token,
            "token_type": "bearer",
            "user": {
                "id": user["id"],
                "username": user["username"],
                "full_name": user["full_name"],
                "created_at": user["created_at"],
            },
        }


@app.get("/api/auth/me")
def get_profile(current_user: dict = Depends(get_current_user)):
    return current_user


# ===================== PUBLIC ENDPOINTS =====================

@app.get("/api/branches")
def get_branches():
    with get_db() as conn, conn.cursor() as cur:
        cur.execute("SELECT * FROM branches ORDER BY branch_code DESC;")
        return cur.fetchall()


@app.post("/api/bookings", status_code=201)
def create_booking(payload: BookingCreate):
    if payload.check_out <= payload.check_in:
        raise HTTPException(status_code=400, detail="Tanggal check-out harus setelah check-in.")
    if not payload.pets:
        raise HTTPException(status_code=400, detail="Minimal 1 anabul harus diisi.")

    suffix = "".join(random.choices(string.digits, k=3))
    booking_code = f"MMZ-{payload.check_in.year}-{suffix}"

    with get_db() as conn, conn.cursor() as cur:
        cur.execute(
            "INSERT INTO owners (full_name, phone_number) VALUES (%s, %s) RETURNING owner_id;",
            (payload.owner_name.strip(), payload.phone_number),
        )
        owner_id = cur.fetchone()["owner_id"]

        cur.execute(
            "SELECT room_id FROM rooms WHERE branch_code = %s AND is_available = TRUE LIMIT 1;",
            (payload.branch_code,),
        )
        room_row = cur.fetchone()
        room_id = room_row["room_id"] if room_row else None

        cur.execute(
            """
            INSERT INTO bookings (
                booking_code, branch_code, owner_id, room_id,
                check_in, check_out, pickup_service, grooming_service, total_price
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
            RETURNING booking_id, booking_code, status;
            """,
            (
                booking_code,
                payload.branch_code,
                owner_id,
                room_id,
                payload.check_in,
                payload.check_out,
                payload.pickup_service,
                payload.grooming_service,
                payload.total_price,
            ),
        )
        booking = cur.fetchone()

        for pet in payload.pets:
            cur.execute(
                """
                INSERT INTO pets (owner_id, pet_name, pet_type, breed, special_note)
                VALUES (%s, %s, %s, %s, %s)
                RETURNING pet_id;
                """,
                (owner_id, pet.name.strip(), pet.type, pet.breed, pet.note),
            )
            pet_id = cur.fetchone()["pet_id"]
            cur.execute(
                "INSERT INTO booking_pets (booking_id, pet_id) VALUES (%s, %s);",
                (booking["booking_id"], pet_id),
            )

        conn.commit()
        return {
            "message": "Reservasi berhasil disimpan",
            "booking_code": booking["booking_code"],
            "status": booking["status"],
        }


@app.get("/api/pantau/{booking_code}")
def track_booking(booking_code: str):
    code = booking_code.strip().upper()
    with get_db() as conn, conn.cursor() as cur:
        cur.execute(
            """
            SELECT b.booking_id, b.booking_code, b.check_in, b.check_out,
                   b.total_price, b.status, br.branch_name, o.full_name AS owner_name,
                   r.room_number
            FROM bookings b
            JOIN branches br ON b.branch_code = br.branch_code
            JOIN owners o ON b.owner_id = o.owner_id
            LEFT JOIN rooms r ON b.room_id = r.room_id
            WHERE b.booking_code = %s;
            """,
            (code,),
        )
        booking = cur.fetchone()
        if not booking:
            raise HTTPException(status_code=404, detail="Kode booking tidak ditemukan.")

        cur.execute(
            """
            SELECT p.pet_name, p.pet_type, p.breed, p.special_note
            FROM pets p
            JOIN booking_pets bp ON p.pet_id = bp.pet_id
            WHERE bp.booking_id = %s;
            """,
            (booking["booking_id"],),
        )
        pets = cur.fetchall()

        cur.execute(
            """
            SELECT report_time, appetite_status, activity_note, health_status
            FROM daily_reports
            WHERE booking_id = %s
            ORDER BY report_time DESC;
            """,
            (booking["booking_id"],),
        )
        reports = cur.fetchall()

        return {**booking, "pets": pets, "reports": reports}


# ===================== PROTECTED ADMIN ENDPOINTS (JWT) =====================

@app.get("/api/admin/bookings")
def list_all_bookings(current_user: dict = Depends(get_current_user)):
    with get_db() as conn, conn.cursor() as cur:
        cur.execute(
            """
            SELECT b.booking_id, b.booking_code, b.check_in, b.check_out,
                   b.status, b.total_price, br.branch_name, o.full_name AS owner_name,
                   r.room_number
            FROM bookings b
            JOIN branches br ON b.branch_code = br.branch_code
            JOIN owners o ON b.owner_id = o.owner_id
            LEFT JOIN rooms r ON b.room_id = r.room_id
            ORDER BY b.booking_id DESC;
            """
        )
        bookings = cur.fetchall()

        for item in bookings:
            cur.execute(
                """
                SELECT p.pet_name, p.pet_type, p.breed
                FROM pets p
                JOIN booking_pets bp ON p.pet_id = bp.pet_id
                WHERE bp.booking_id = %s;
                """,
                (item["booking_id"],),
            )
            item["pets"] = cur.fetchall()

        return bookings


@app.patch("/api/admin/bookings/{booking_id}/status")
def update_booking_status(
    booking_id: int,
    payload: StatusUpdateInput,
    current_user: dict = Depends(get_current_user),
):
    allowed = {"PENDING", "CONFIRMED", "CHECKED_IN", "COMPLETED", "CANCELLED"}
    new_status = payload.status.strip().upper()
    if new_status not in allowed:
        raise HTTPException(status_code=400, detail="Status tidak valid.")

    with get_db() as conn, conn.cursor() as cur:
        cur.execute(
            "UPDATE bookings SET status = %s WHERE booking_id = %s RETURNING booking_id, status;",
            (new_status, booking_id),
        )
        updated = cur.fetchone()
        if not updated:
            raise HTTPException(status_code=404, detail="Booking tidak ditemukan.")
        conn.commit()
        return updated


@app.post("/api/admin/reports", status_code=201)
def create_daily_report(
    payload: DailyReportInput,
    current_user: dict = Depends(get_current_user),
):
    with get_db() as conn, conn.cursor() as cur:
        cur.execute("SELECT booking_id FROM bookings WHERE booking_id = %s;", (payload.booking_id,))
        if not cur.fetchone():
            raise HTTPException(status_code=404, detail="Booking tidak ditemukan.")

        cur.execute(
            """
            INSERT INTO daily_reports (booking_id, appetite_status, activity_note, health_status)
            VALUES (%s, %s, %s, %s)
            RETURNING report_id, report_time;
            """,
            (
                payload.booking_id,
                payload.appetite_status.strip(),
                payload.activity_note.strip(),
                payload.health_status.strip(),
            ),
        )
        report = cur.fetchone()
        conn.commit()
        return {"message": "Laporan harian berhasil ditambahkan", **report}
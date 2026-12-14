from datetime import date
import random
import string
from typing import List, Optional

import psycopg
from psycopg.rows import dict_row
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Momozzy Pet Care API", version="1.0.0")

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


def get_db():
    return psycopg.connect(**DB_CONFIG, row_factory=dict_row)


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
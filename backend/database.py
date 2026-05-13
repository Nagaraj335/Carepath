import sqlite3
from datetime import datetime

DB_FILE = 'carepath.db'

def init_db():
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS checkins (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            appetite INTEGER,
            sleep INTEGER,
            pain INTEGER,
            mood INTEGER,
            energy INTEGER,
            notes TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

def save_checkin(data: dict):
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute('''
        INSERT INTO checkins (appetite, sleep, pain, mood, energy, notes, timestamp)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ''', (data['appetite'], data['sleep'], data['pain'], data['mood'], data['energy'], data.get('notes', ''), datetime.now()))
    conn.commit()
    conn.close()

def get_recent_checkins(limit=7):
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    c = conn.cursor()
    c.execute('SELECT * FROM checkins ORDER BY timestamp DESC LIMIT ?', (limit,))
    rows = c.fetchall()
    conn.close()
    return [dict(row) for row in rows]

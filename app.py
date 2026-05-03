from flask import Flask, render_template, request, redirect, url_for, flash
import mysql.connector
from config import DB_CONFIG
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'amplify_secret_key_2024'

def get_db():
    return mysql.connector.connect(**DB_CONFIG)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/contact', methods=['POST'])
def contact():
    name    = request.form.get('name', '').strip()
    email   = request.form.get('email', '').strip()
    subject = request.form.get('subject', '').strip()
    message = request.form.get('message', '').strip()

    if not all([name, email, subject, message]):
        flash('All fields are required.', 'error')
        return redirect(url_for('index') + '#contact')

    try:
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            "INSERT INTO contacts (name, email, subject, message, created_at) VALUES (%s, %s, %s, %s, %s)",
            (name, email, subject, message, datetime.now())
        )
        db.commit()
        cursor.close()
        db.close()
        flash('Message sent successfully! We will reply within 24 hours.', 'success')
    except Exception as e:
        flash('Something went wrong. Please try again.', 'error')
        print(f"DB Error: {e}")

    return redirect(url_for('index') + '#contact')

@app.route('/newsletter', methods=['POST'])
def newsletter():
    email = request.form.get('email', '').strip()

    if not email:
        flash('Email is required.', 'error')
        return redirect(url_for('index') + '#footer')

    try:
        db = get_db()
        cursor = db.cursor()

        # Check if email already subscribed
        cursor.execute("SELECT id FROM newsletter WHERE email = %s", (email,))
        existing = cursor.fetchone()

        if existing:
            flash('You are already subscribed!', 'info')
        else:
            cursor.execute(
                "INSERT INTO newsletter (email, subscribed_at) VALUES (%s, %s)",
                (email, datetime.now())
            )
            db.commit()
            flash('Thanks for subscribing! Check your inbox to confirm.', 'success')

        cursor.close()
        db.close()
    except Exception as e:
        flash('Something went wrong. Please try again.', 'error')
        print(f"DB Error: {e}")

    return redirect(url_for('index') + '#footer')

@app.route('/plan-request', methods=['POST'])
def plan_request():
    plan    = request.form.get('plan', '')
    name    = request.form.get('name', '').strip()
    email   = request.form.get('email', '').strip()
    company = request.form.get('company', '').strip()
    phone   = request.form.get('phone', '').strip()
    budget  = request.form.get('budget', '').strip()
    goals   = request.form.get('goals', '').strip()

    try:
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            "INSERT INTO plan_requests (plan, name, email, company, phone, budget, goals, created_at) VALUES (%s,%s,%s,%s,%s,%s,%s,%s)",
            (plan, name, email, company, phone, budget, goals, datetime.now())
        )
        db.commit()
        cursor.close()
        db.close()
    except Exception as e:
        print(f"DB Error: {e}")

    return redirect(url_for('index') + '#pricing')

if __name__ == '__main__':
    app.run(debug=True)


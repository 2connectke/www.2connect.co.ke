#!/usr/bin/env python3
"""Sends one plain-text email through Gmail SMTP. Usage: send-mail.py SUBJECT  (body on stdin).
Needs NOTIFY_EMAIL (recipient and sender) and GMAIL_APP_PASSWORD in the environment."""
import os, smtplib, ssl, sys
from email.message import EmailMessage

to, pw = os.environ.get("NOTIFY_EMAIL"), os.environ.get("GMAIL_APP_PASSWORD", "").replace(" ", "")
if not to or not pw:
    sys.exit("NOTIFY_EMAIL or GMAIL_APP_PASSWORD missing")
m = EmailMessage(); m["From"] = to; m["To"] = to; m["Subject"] = sys.argv[1]; m.set_content(sys.stdin.read())
with smtplib.SMTP_SSL("smtp.gmail.com", 465, context=ssl.create_default_context(), timeout=60) as s:
    s.login(to, pw); s.send_message(m)

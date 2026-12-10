import os
from datetime import datetime

import firebase_admin
from firebase_admin import credentials, firestore
import serial

# Initialize Firestore (path to a service-account key, kept outside the repo)
cred = credentials.Certificate(os.environ['FIREBASE_CREDENTIALS'])
firebase_admin.initialize_app(cred)
store = firestore.client()

# Firestore collection name
COLLECTION_NAME = 'COLLECTION_TO_ADD_TO'  # Replace with your Firestore collection name

# Set the serial port and baud rate for the Arduino.
ser = serial.Serial('/dev/cu.usbmodem21301', 9600, timeout=1)


def send_current_datetime_to_firestore():
    current_datetime = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    data = {
        'datetime': 'The current time is' + current_datetime
    }
    doc_ref = store.collection(COLLECTION_NAME).document()
    doc_ref.set(data)
    print(f'Sent current datetime: {current_datetime} to Firestore')


try:
    while True:
        if ser.in_waiting > 0:
            line = ser.readline().decode('utf-8').strip()
            if line == 'Hi':
                send_current_datetime_to_firestore()
except KeyboardInterrupt:
    print('Serial connection interrupted')
finally:
    ser.close()

# Haven

> A DIY home security prototype that shows Arduino alarms and webcam snapshots in a mobile app.

![React Native](https://img.shields.io/badge/React_Native-0.74.1-61DAFB?style=flat&logo=react&logoColor=white) ![Expo](https://img.shields.io/badge/Expo-SDK_51-000020?style=flat&logo=expo&logoColor=white) ![License](https://img.shields.io/badge/license-MIT-blue?style=flat)

![Project cover](docs/images/cover.png)

## About

Haven combines a distance alarm and a webcam so you can review both from one screen. An Arduino sounds a buzzer when the measured distance crosses a threshold. A Python bridge records those alarms in Firestore, while a separate YOLOv5 script uploads selected frames with object detections to Firebase Storage.

**1st Place Overall at MontyHacks VII.**

## Features

- Displays the measured distance on a 16×2 LCD and sounds a buzzer at either alarm threshold.
- Records a timestamp in Firestore when the Python bridge receives an alarm over USB serial.
- Samples webcam frames with YOLOv5 detections and uploads them as JPEGs to Firebase Storage.
- Shows alarm records and uploaded snapshots from the app’s Home tab.
- Displays sample locations on the Community map.

## Gallery

<table>
  <tr>
    <td width="50%"><img src="docs/images/gallery-1.png" alt="Haven app Home tab with Show Recent Alarms and Show Camera Feed buttons, a blurred embedded video, and a Disarmed switch, beside cards for Recent Alarms, Camera Feed, and Community" /><br /><sub>Screenshot of the app's web build: the Home tab with its alarm and camera buttons and the arm switch (embedded video blurred)</sub></td>
    <td width="50%"><img src="docs/images/gallery-2.png" alt="Diagram of a sensor path from ultrasonic sensor to Arduino, Python bridge, and Firestore, and a camera path from webcam to YOLOv5 to Firebase Storage, both feeding the Haven app" /><br /><sub>The sensor path and the camera path, joined in the app through Firestore and Storage</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-3.png" alt="Code from haven_sensor.ino that beeps and prints Hi at 40 cm or below or 55 cm or above, and from serial_to_firestore.py that writes a Firestore record on Hi" /><br /><sub>The sketch sends "Hi" at 40 cm or below or 55 cm or above, and the bridge turns each one into a Firestore record</sub></td>
    <td width="50%"><img src="docs/images/gallery-4.png" alt="Code from detect.py with a take_photo_and_upload function that uploads a detection frame to Firebase Storage" /><br /><sub>The modified detect.py uploads a sample of frames with detections to Firebase Storage</sub></td>
  </tr>
</table>

## Tech Stack

| Layer | Technology |
|---|---|
| Mobile app | JavaScript, React Native 0.74.1, Expo SDK 51, React Navigation, react-native-maps |
| Data | Firebase Firestore for alarms, Firebase Storage for snapshots |
| Computer vision | Python, YOLOv5, PyTorch, OpenCV |
| Serial bridge | Python, pyserial, Firebase Admin SDK |
| Hardware | Arduino, ultrasonic distance sensor, I²C LCD, buzzer |

## Getting Started

### Prerequisites

- Node.js and npm, plus an Expo client compatible with SDK 51
- Python 3 with pip and a webcam for object detection
- Arduino IDE with the `LiquidCrystal_I2C` library, an Arduino, an ultrasonic sensor, an I²C LCD, and a buzzer
- A Firebase project with Firestore and Storage enabled, plus a service-account JSON file stored outside the repository

### Installation

~~~bash
git clone https://github.com/alaapjoshi/Haven.git
cd Haven

(cd app && npm ci && cp -n .env.example .env.local)

python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r bridge/requirements.txt
export FIREBASE_CREDENTIALS=/path/to/your-service-account.json
~~~

Fill in `app/.env.local` with your Firebase web app configuration. Set the serial device in `bridge/serial_to_firestore.py` to your Arduino’s port. If you change the Firestore collection, use the same name in the bridge and `app/AlarmList.js`.

For camera detection, place `detection/detect.py` at the root of a compatible Ultralytics YOLOv5 checkout. Install that checkout’s requirements and `detection/requirements.txt` in the virtual environment. Set the `storageBucket` option in the copied script to the bucket configured in the mobile app.

### Usage

1. Open `arduino/haven_sensor/haven_sensor.ino` in the Arduino IDE and upload it to the board. Connect the sensor trigger to pin 9, the echo to pin 10, and the buzzer to pin 8. The sketch expects the LCD at I²C address `0x27`.
2. From the Haven root, start the serial bridge with `python bridge/serial_to_firestore.py`. Move an object to 40 cm or closer, or to 55 cm or farther. The buzzer sounds and the bridge prints a Firestore confirmation with the timestamp.
3. From the YOLOv5 checkout, run the copied script with `python detect.py --weights yolov5s.pt --source 0`. Selected frames containing detections print a `File uploaded to:` message.
4. From the Haven root, run `cd app` and `npm start`. Open the app in your Expo client, then tap **Show Recent Alarms** or **Show Camera Feed** on the Home tab.

## Project Structure

~~~text
Haven/
  app/                          # Expo app with Home and Community tabs
    App.js                      # navigation and Home controls
    AlarmList.js                # reads alarm records from Firestore
    CameraFeed.js               # lists snapshots from Firebase Storage
    CommunityMap.js             # displays sample map markers
    firebaseConfig.js           # reads Expo environment variables
  arduino/haven_sensor/         # distance sensing, LCD, and buzzer sketch
  bridge/                       # serial listener and Firestore writer
  detection/                    # modified YOLOv5 detector and snapshot uploader
  docs/images/                  # cover, gallery, and their sources
~~~

## How It Works

~~~mermaid
flowchart LR
  Sensor[Ultrasonic sensor] --> Arduino[Arduino with LCD and buzzer]
  Arduino -->|USB serial| Bridge[Python bridge]
  Bridge --> Firestore[(Firestore)]
  Camera[Webcam] --> Detector[YOLOv5 detector]
  Detector --> Storage[(Firebase Storage)]
  Firestore --> App[Expo app]
  Storage --> App
~~~

The Arduino converts echo duration into centimeters and sends `Hi` over serial on each reading at or beyond either threshold. The bridge listens at 9600 baud and writes one Firestore document per message using the host’s local time. The detector samples frames after object detection, saves the selected images locally, and uploads them to the root of the Storage bucket. The app fetches the alarm documents and image URLs when their respective Home panels open.

## Future Improvements

- Connect the Home tab’s arm switch to the alarm system. It currently changes local UI state.
- Move the serial port, Firestore collection, and Storage bucket into configuration.
- Add Firebase Authentication and rules for who can read alarm records and snapshots.

## Author

**Alaap Joshi** - Computer Science + Data Science, Rutgers University-New Brunswick
[GitHub](https://github.com/alaapjoshi) | [LinkedIn](https://linkedin.com/in/alaapjoshi)

## License

MIT. See [LICENSE](LICENSE). The modified Ultralytics script in `detection/detect.py` carries its AGPL-3.0 license.

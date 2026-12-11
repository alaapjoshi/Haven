<p align="center"><img src="docs/images/banner.png" alt="Haven, a DIY home security app for distance alarms and webcam snapshots"></p>

# Haven

Haven is a DIY home security prototype that brings Arduino distance alarms and webcam snapshots into one mobile app.

![React Native](https://img.shields.io/badge/React_Native-0.74.1-61DAFB?style=flat&logo=react&logoColor=white) ![Expo](https://img.shields.io/badge/Expo-SDK_51-000020?style=flat&logo=expo&logoColor=white) ![License](https://img.shields.io/badge/license-MIT-blue?style=flat)

## Highlights

- **1st Place Overall** at MontyHacks VII.
- **2 distance thresholds** trigger the buzzer at 40 cm or closer and 55 cm or farther.
- **60% sampling chance** for webcam frames with detections. The detector saves selected frames as JPEGs and uploads them to Firebase Storage.

## Gallery

<table>
  <tr>
    <td width="50%"><img src="docs/images/gallery-1.png" alt="Haven app Home tab with Show Recent Alarms and Show Camera Feed buttons, a blurred embedded video, and a Disarmed switch, beside cards for Recent Alarms, Camera Feed, and Community" /><br /><sub>Home tab with alarm and camera controls. The embedded video is blurred.</sub></td>
    <td width="50%"><img src="docs/images/gallery-2.png" alt="Diagram of a sensor path from ultrasonic sensor to Arduino, Python bridge, and Firestore, and a camera path from webcam to YOLOv5 to Firebase Storage, both feeding the Haven app" /><br /><sub>The sensor path and the camera path, joined in the app through Firestore and Storage</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-3.png" alt="Code from haven_sensor.ino that beeps and prints Hi at 40 cm or below or 55 cm or above, and from serial_to_firestore.py that writes a Firestore record on Hi" /><br /><sub>The sketch sends "Hi" at 40 cm or below or 55 cm or above, and the bridge turns each one into a Firestore record</sub></td>
    <td width="50%"><img src="docs/images/gallery-4.png" alt="Code from detect.py with a take_photo_and_upload function that uploads a detection frame to Firebase Storage" /><br /><sub>The modified detect.py uploads a sample of frames with detections to Firebase Storage</sub></td>
  </tr>
</table>

## How it works

The Arduino displays distance on its LCD and sends `Hi` over USB serial whenever an alarm threshold is met. The Python bridge writes one Firestore record per message using the host's local time. A separate YOLOv5 process uploads selected webcam snapshots. The Home tab fetches alarm records and snapshots when their panels open.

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

## Run it

Start from the [Haven repository](https://github.com/alaapjoshi/Haven.git) root. You'll need Node.js and npm, an Expo client compatible with SDK 51, and a Firebase project with Firestore and Storage enabled.

**App.** Copy the example environment file and fill in `app/.env.local` with your Firebase web app configuration.

~~~bash
cd app
npm ci
cp -n .env.example .env.local
~~~

Then run `npm start` from `app/` and open the app in your Expo client. Use **Show Recent Alarms** and **Show Camera Feed** on Home.

**Arduino and serial bridge.** In the Arduino IDE, install `LiquidCrystal_I2C` and upload `arduino/haven_sensor/haven_sensor.ino`. Wire trigger to pin 9, echo to pin 10, and the buzzer to pin 8. The sketch expects the LCD at I²C address `0x27`.

Set the serial device in `bridge/serial_to_firestore.py` and use the same Firestore collection name there and in `app/AlarmList.js`. From the Haven root, run the following with Python 3 and a Firebase service-account key stored outside the repo.

~~~bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r bridge/requirements.txt
export FIREBASE_CREDENTIALS=/path/to/your-service-account.json
python bridge/serial_to_firestore.py
~~~

**Webcam detector.** In a second terminal, activate the same virtual environment and export the same `FIREBASE_CREDENTIALS` path. From the Haven root, install the detector dependencies and copy the script to the root of a compatible Ultralytics YOLOv5 checkout.

~~~bash
python -m pip install -r detection/requirements.txt
cp detection/detect.py /path/to/yolov5/detect.py
~~~

Use a separate checkout for Haven's modified script. Set `storageBucket` in the copied script to the bucket in `app/.env.local`, then run these commands from the YOLOv5 checkout with a webcam connected.

~~~bash
python -m pip install -r requirements.txt
python detect.py --weights yolov5s.pt --source 0
~~~

## Stack

| Layer | Technology |
|---|---|
| App | JavaScript, React Native 0.74.1, Expo SDK 51, React Navigation, react-native-maps |
| Data | Firebase Firestore for alarms, Firebase Storage for snapshots |
| Camera | Python, YOLOv5, PyTorch, OpenCV |
| Bridge | Python, pyserial, Firebase Admin SDK |
| Hardware | Arduino, ultrasonic distance sensor, I²C LCD, buzzer |

## Notes

- The arm switch changes local app state only. The Arduino runs independently of the switch.
- Camera Feed shows uploaded snapshots. The Community map uses sample locations.
- The app has no Firebase sign-in flow. The serial device, Firestore collection, and detector bucket are configured in source.

## Author

**Alaap Joshi** · [GitHub](https://github.com/alaapjoshi) · [LinkedIn](https://linkedin.com/in/alaapjoshi)

## License

MIT. See [LICENSE](LICENSE). The modified Ultralytics script in `detection/detect.py` carries its AGPL-3.0 license.

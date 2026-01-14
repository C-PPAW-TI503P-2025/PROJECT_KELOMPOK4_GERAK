#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// ==========================================
// 1. KONFIGURASI WIFI
// ==========================================
const char* ssid = "otw";
const char* password = "asikinaja";

// ==========================================
// 2. KONFIGURASI BACKEND
// ==========================================
const char* backendBaseURL = "http://10.78.80.195:3000/api"; 

// ==========================================
// 3. KONFIGURASI PIN
// ==========================================
const int pirPin = 14;    // Pastikan kabel tidak melilit antena WiFi ESP32
const int buzzerPin = 12;

// ==========================================
// VARIABLE GLOBAL
// ==========================================
String currentStatus = "offline"; 
bool systemArmed = false; 
bool motionActive = false; 

// Timer Sync
unsigned long lastSyncTime = 0;
const long syncInterval = 2000; 

// Konfigurasi Filter Noise
const int calibrationTime = 15; // Waktu kalibrasi awal (detik)
// Berapa lama sinyal harus STABIL HIGH agar dianggap manusia (ms)
// WiFi spike biasanya < 100ms. Gerakan manusia biasanya > 2000ms (tergantung setelan di sensor)
const long minMotionDuration = 1000; 

void setup() {
  Serial.begin(115200);
  
  // REVISI: KEMBALI KE INPUT BIASA (Tanpa Pullup) atau INPUT_PULLDOWN
  // Kebanyakan PIR outputnya 3.3V Active High.
  // INPUT_PULLDOWN menjaga pin tetap 0 saat tidak ada sinyal (mencegah floating).
  pinMode(pirPin, INPUT_PULLDOWN); 
  
  pinMode(buzzerPin, OUTPUT);
  digitalWrite(buzzerPin, LOW);
  
  Serial.println("\n\n=================================");
  Serial.println("   SMART SECURITY - STABLE VER   ");
  Serial.println("=================================");
  
  // --- KALIBRASI WAJIB ---
  Serial.print("⏳ Kalibrasi Sensor (JANGAN BERGERAK) ");
  for(int i = 0; i < calibrationTime; i++){
      Serial.print(".");
      delay(1000);
  }
  Serial.println("\n✓ Kalibrasi Selesai.");
  
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\n✓ WiFi Connected!");
  Serial.print("IP: "); Serial.println(WiFi.localIP());
  
  Serial.println("✓ SYSTEM READY! Menunggu Perintah...");
}

void loop() {
  // -------------------------------------------------
  // 1. CEK SENSOR (DENGAN VERIFIKASI DURASI)
  // -------------------------------------------------
  if (systemArmed) {
    // Kita baca kondisi sensor saat ini
    if (digitalRead(pirPin) == HIGH) {
        
        // JANGAN LANGSUNG PERCAYA!
        // Cek apakah sinyal bertahan selama 'minMotionDuration' (misal 300ms)
        // Tanpa putus (LOW). Kalau putus berarti noise WiFi.
        
        boolean validMotion = true;
        unsigned long startCheck = millis();
        
        while ((millis() - startCheck) < minMotionDuration) {
            // Jika di tengah pengecekan sinyal turun ke LOW, itu pasti Noise!
            if (digitalRead(pirPin) == LOW) {
                validMotion = false;
                // Serial.println("Noise detected (Ignored)"); // Debugging noise
                break; 
            }
        }

        // Jika setelah dicek sinyalnya MEMANG STABIL HIGH
        if (validMotion && !motionActive) {
            motionActive = true;
            Serial.println("\n⚠️ GERAKAN TERVERIFIKASI! ALARM!");
            
            soundAlarm(); 
            sendMotionAlert(); 
        }
    } else {
       // Reset state jika sensor LOW
       motionActive = false; 
    }
  }

  // -------------------------------------------------
  // 2. SYNC STATUS DENGAN SERVER
  // -------------------------------------------------
  if (millis() - lastSyncTime > syncInterval) {
    lastSyncTime = millis(); 
    syncStatusWithBackend();
  }
}

// --- FUNGSI PENDUKUNG ---

void soundAlarm() {
  for(int i = 0; i < 3; i++) {
    digitalWrite(buzzerPin, HIGH);
    delay(150); 
    digitalWrite(buzzerPin, LOW);
    delay(100);
  }
}

void syncStatusWithBackend() {
  if(WiFi.status() != WL_CONNECTED) return;
  HTTPClient http;
  String url = String(backendBaseURL) + "/device/1/status"; 
  http.begin(url);
  int httpCode = http.GET(); 

  if (httpCode > 0) {
    String payload = http.getString();
    StaticJsonDocument<200> doc;
    DeserializationError error = deserializeJson(doc, payload);
    if (!error) {
      String newStatus = String((const char*)doc["status"]);
      if (newStatus != currentStatus) {
        Serial.print("\n[SYNC] Status: "); Serial.println(newStatus);
        currentStatus = newStatus;
        if (newStatus == "armed") {
           systemArmed = true;
           Serial.println("🔒 ARMED");
        } else {
           systemArmed = false;
           Serial.println("🔓 DISARMED");
        }
      }
    }
  } 
  http.end();
}

void sendMotionAlert() {
  if(WiFi.status() != WL_CONNECTED) return;
  HTTPClient http;
  String url = String(backendBaseURL) + "/motion";
  http.begin(url);
  http.addHeader("Content-Type", "application/json");
  StaticJsonDocument<100> doc;
  doc["deviceId"] = 1; 
  String jsonData;
  serializeJson(doc, jsonData);
  http.POST(jsonData);
  http.end();
}
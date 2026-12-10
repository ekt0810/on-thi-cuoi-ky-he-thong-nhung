// Bài c: hai LED thay phiên nhau sáng, bắt đầu bằng LED đỏ.
const int LED_DO = 23;
const int LED_XANH = 18;
const unsigned long THOI_GIAN_PHA_MS = 2000;

void setup() {
  pinMode(LED_DO, OUTPUT);
  pinMode(LED_XANH, OUTPUT);
}

void loop() {
  digitalWrite(LED_XANH, LOW);
  digitalWrite(LED_DO, HIGH);
  delay(THOI_GIAN_PHA_MS);

  digitalWrite(LED_DO, LOW);
  digitalWrite(LED_XANH, HIGH);
  delay(THOI_GIAN_PHA_MS);
}

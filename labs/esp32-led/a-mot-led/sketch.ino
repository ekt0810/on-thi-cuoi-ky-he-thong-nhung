// Bài a: LED đỏ tắt 2 giây, sau đó sáng 2 giây.
const int LED_DO = 23;
const unsigned long THOI_GIAN_PHA_MS = 2000;

void setup() {
  pinMode(LED_DO, OUTPUT);
}

void loop() {
  digitalWrite(LED_DO, LOW);
  delay(THOI_GIAN_PHA_MS);

  digitalWrite(LED_DO, HIGH);
  delay(THOI_GIAN_PHA_MS);
}

/*
  ================================================================
   B01  -  3 BUTON, 3 LED
  ================================================================
   Her buton kendi rengindeki LED'i farkli bir mantikla yonetir:
     1) Yesil  (pin 8,  buton 2): Lamba anahtari  -> bas-birak ac / kapa
     2) Sari   (pin 9,  buton 3): Buzdolabi isigi -> basmazsan yanik, basinca sonuk
     3) Kirmizi(pin 10, buton 4): Kapi zili       -> basili tutunca yanik

   Devre:
     - 3 LED: uzun bacak (+) -> pin 8, 9, 10
              kisa bacak (-) -> 220 ohm direnc -> breadboard (-) GND rayi
     - 3 Buton: orta olugun ustune oturur; capraz iki bacak kullanilir
                bir bacak -> (-) GND rayi, capraz bacak -> pin 2, 3, 4
     - Arduino GND -> breadboard ust (-) rayi
  ================================================================
*/

const int LED_YESIL   = 8;    // 1. LED: lamba anahtari (ac / kapa)
const int LED_SARI    = 9;    // 2. LED: buzdolabi isigi (ters mantik)
const int LED_KIRMIZI = 10;   // 3. LED: kapi zili (basili tutunca yanik)

const int BTN_YESIL   = 2;    // 1. buton (INPUT_PULLUP: basinca LOW)
const int BTN_SARI    = 3;    // 2. buton
const int BTN_KIRMIZI = 4;    // 3. buton

bool yesilAcik = false;       // yesil LED su an yanik mi?
int  onceki    = HIGH;        // 1. butonun bir onceki durumu

void setup() {
  pinMode(LED_YESIL, OUTPUT);
  pinMode(LED_SARI, OUTPUT);
  pinMode(LED_KIRMIZI, OUTPUT);

  pinMode(BTN_YESIL, INPUT_PULLUP);
  pinMode(BTN_SARI, INPUT_PULLUP);
  pinMode(BTN_KIRMIZI, INPUT_PULLUP);
}

void loop() {
  int simdi = digitalRead(BTN_YESIL);
  if (onceki == HIGH && simdi == LOW) {
    yesilAcik = !yesilAcik;
  }
  onceki = simdi;
  digitalWrite(LED_YESIL, yesilAcik);

  if (digitalRead(BTN_SARI) == HIGH) {
    digitalWrite(LED_SARI, HIGH);
  } else {
    digitalWrite(LED_SARI, LOW);
  }

  if (digitalRead(BTN_KIRMIZI) == LOW) {
    digitalWrite(LED_KIRMIZI, HIGH);
  } else {
    digitalWrite(LED_KIRMIZI, LOW);
  }

  delay(30);
}

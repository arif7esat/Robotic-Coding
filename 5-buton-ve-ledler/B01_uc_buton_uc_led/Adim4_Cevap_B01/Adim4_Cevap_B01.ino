/*
  ================================================================
   B01  -  3 BUTON, 3 LED  (GOREV CEVAPLARI)
  ================================================================
   Asagidaki GOREV sayisini 1, 2 ya da 3 yapip yukle:
     1 -> Yesil LED acilista YANIK baslar (basinca soner, tekrar basinca yanar)
     2 -> Sari ve Kirmizi butonlarin gorevleri yer degistirir
     3 -> Acil durum: 3 butona ayni anda basili tutunca 3 LED birlikte yanip soner
  ================================================================
*/

const int GOREV = 1;     // <-- 1, 2 ya da 3

const int LED_YESIL   = 8;
const int LED_SARI    = 9;
const int LED_KIRMIZI = 10;

const int BTN_YESIL   = 2;
const int BTN_SARI    = 3;
const int BTN_KIRMIZI = 4;

bool yesilAcik = (GOREV == 1);   // Gorev 1: acilista true (yanik)
int  onceki    = HIGH;

void setup() {
  pinMode(LED_YESIL, OUTPUT);
  pinMode(LED_SARI, OUTPUT);
  pinMode(LED_KIRMIZI, OUTPUT);

  pinMode(BTN_YESIL, INPUT_PULLUP);
  pinMode(BTN_SARI, INPUT_PULLUP);
  pinMode(BTN_KIRMIZI, INPUT_PULLUP);
}

void loop() {
  if (GOREV == 3 &&
      digitalRead(BTN_YESIL) == LOW &&
      digitalRead(BTN_SARI) == LOW &&
      digitalRead(BTN_KIRMIZI) == LOW) {
    digitalWrite(LED_YESIL, HIGH);
    digitalWrite(LED_SARI, HIGH);
    digitalWrite(LED_KIRMIZI, HIGH);
    delay(150);
    digitalWrite(LED_YESIL, LOW);
    digitalWrite(LED_SARI, LOW);
    digitalWrite(LED_KIRMIZI, LOW);
    delay(150);
    onceki = LOW;
    return;
  }

  int simdi = digitalRead(BTN_YESIL);
  if (onceki == HIGH && simdi == LOW) {
    yesilAcik = !yesilAcik;
  }
  onceki = simdi;
  digitalWrite(LED_YESIL, yesilAcik);

  if (GOREV == 2) {
    // Sari: kapi zili (basili tutunca yanik)
    if (digitalRead(BTN_SARI) == LOW) {
      digitalWrite(LED_SARI, HIGH);
    } else {
      digitalWrite(LED_SARI, LOW);
    }
    // Kirmizi: buzdolabi isigi (basmazsan yanik)
    if (digitalRead(BTN_KIRMIZI) == HIGH) {
      digitalWrite(LED_KIRMIZI, HIGH);
    } else {
      digitalWrite(LED_KIRMIZI, LOW);
    }
  } else {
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
  }

  delay(30);
}

/*
  ================================================================
   S01  -  IŞIK ANAHTARI
  ================================================================
   Aydınlıkta buzzer öter, LDR'yi elinle kapatınca tamamen susar.
   Devre: ders devresinin aynısı (LDR, 10k, buzzer). Aktif ve
   pasif buzzer ile çalışır.

   ÖNEMLİ: Kartı açarken (ya da RESET'e basarken) LDR'nin üstünü
   KAPATMA. Arduino ilk anda sınıfın ışığını ölçüp eşiği ona göre
   kurar. Ders sırasında ışık değişirse (perde, lamba) RESET'e bas.
  ================================================================
*/

const int LDR_PIN = A0;      // ışık sensörü
const int BUZZER  = A5;      // buzzer

int esik;                    // bundan az ya da eşitse "karanlık"

void setup() {
  int ortam = analogRead(LDR_PIN);   // açılışta sınıfın ışığını ölç
  esik = ortam / 2;                  // ortamdaki sayının yarısı
}

void loop() {
  int isik = analogRead(LDR_PIN);    // şu anki ışık: 0 ... 1023

  if (isik > esik) {
    tone(BUZZER, 1000);              // aydınlık: ses var
  } else {
    noTone(BUZZER);                  // karanlık: sessiz
  }

  delay(50);
}
